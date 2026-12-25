"use client";

import * as THREE from "three";
import type { BikeModel } from "@/data/bikes";
import { applyTextureAspect, createEngineTextureCache, type EngineTextureCache } from "./textureCache";

export type LightingMode = "softbox" | "atelier" | "dusk";

export interface ProjectedBadge {
  slug: string;
  x: number;
  y: number;
  visible: boolean;
}

interface BaySlot {
  bike: BikeModel;
  index: number;
  baseX: number;
  baseZ: number;
  yawY: number;
  bikePlane: THREE.Mesh;
  reflectionPlane: THREE.Mesh;
  plinthGroup: THREE.Group;
  spotLight: THREE.SpotLight;
  beamMesh: THREE.Mesh;
  haloMesh: THREE.Mesh;
  targetHeight: number;
}

interface ShowroomEngineOptions {
  container: HTMLElement;
  bikes: BikeModel[];
  reducedMotion: boolean;
  onSelectBike: (slug: string) => void;
  onHoverBike: (slug: string | null) => void;
  onProjectBadges: (badges: ProjectedBadge[]) => void;
  onWebGLFailure: () => void;
}

function createBasaltFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#100f0d";
    ctx.fillRect(0, 0, 512, 512);

    // Subtle stone mineral speckle
    for (let i = 0; i < 3200; i++) {
      const x = (i * 73) % 512;
      const y = (i * 197 + Math.floor(i / 7)) % 512;
      const v = 16 + (i % 14);
      ctx.fillStyle = `rgb(${v},${v - 1},${v - 3})`;
      ctx.fillRect(x, y, 2, 2);
    }

    // Fine stone expansion joints
    ctx.strokeStyle = "rgba(185, 150, 88, 0.14)";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 510, 510);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(256, 0);
    ctx.lineTo(256, 512);
    ctx.moveTo(0, 256);
    ctx.lineTo(512, 256);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 7);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFloorHaloTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 126);
    grad.addColorStop(0, "rgba(212, 178, 114, 0.36)");
    grad.addColorStop(0.45, "rgba(185, 150, 88, 0.12)");
    grad.addColorStop(1, "rgba(185, 150, 88, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createConcentricConcreteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, "#12110f");
    grad.addColorStop(0.35, "#1a1815");
    grad.addColorStop(1, "#0d0c0b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);

    // Subtle fluted vertical architectural texture
    for (let x = 0; x < 256; x += 16) {
      ctx.fillStyle = "rgba(255,255,255,0.025)";
      ctx.fillRect(x, 0, 3, 512);
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.fillRect(x + 3, 0, 2, 512);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class ShowroomEngine {
  private container: HTMLElement;
  private bikes: BikeModel[];
  private reducedMotion: boolean;
  private onSelectBike: (slug: string) => void;
  private onHoverBike: (slug: string | null) => void;
  private onProjectBadges: (badges: ProjectedBadge[]) => void;

  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private slots: BaySlot[] = [];
  private softboxMats: THREE.MeshBasicMaterial[] = [];
  private keyLights: THREE.PointLight[] = [];
  private ambientLight: THREE.AmbientLight;
  private dustPoints: THREE.Points | null = null;
  private dustBaseY: Float32Array | null = null;

  private disposables: Array<{ dispose: () => void }> = [];
  private texCache: EngineTextureCache = createEngineTextureCache();
  private resizeObserver: ResizeObserver | null = null;
  private rafId: number | null = null;
  private disposed = false;
  private sleeping = false;

  private selectedSlug: string | null = null;
  private focusSlug: string | null = null;
  private hoveredSlug: string | null = null;
  private lightingMode: LightingMode = "softbox";
  private clock = new THREE.Clock();

  private camPos = new THREE.Vector3(0, 2.22, 11.9);
  private camLook = new THREE.Vector3(0, 1.04, -0.4);
  private targetCamPos = new THREE.Vector3(0, 2.22, 11.9);
  private targetCamLook = new THREE.Vector3(0, 1.04, -0.4);
  private dragTiltX = 0;
  private walkOrbitX = 0;
  private isPointerDown = false;
  private dragStartX = 0;
  private draggedDist = 0;
  private pointer = new THREE.Vector2(0, 0);
  private raycaster = new THREE.Raycaster();

  constructor(opts: ShowroomEngineOptions) {
    this.container = opts.container;
    this.bikes = opts.bikes;
    this.reducedMotion = opts.reducedMotion;
    this.onSelectBike = opts.onSelectBike;
    this.onHoverBike = opts.onHoverBike;
    this.onProjectBadges = opts.onProjectBadges;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color("#0b0b0a");
    this.scene.fog = new THREE.FogExp2("#0b0b0a", 0.028);

    const w = Math.max(opts.container.clientWidth, 320);
    const h = Math.max(opts.container.clientHeight, 320);
    this.camera = new THREE.PerspectiveCamera(w < 768 ? 58 : 42, w / h, 0.1, 65);
    this.ambientLight = new THREE.AmbientLight("#f1ede4", 0.46);
    this.scene.add(this.ambientLight);

    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      if (!gl) {
        opts.onWebGLFailure();
        return;
      }

      this.renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      this.renderer.setSize(w, h, false);
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.06;
      canvas.className = "showroom-canvas";
      canvas.setAttribute("aria-label", "Interactive Royal Enfield 3D Architectural Atelier");
      this.container.prepend(canvas);
    } catch {
      opts.onWebGLFailure();
      return;
    }

    this.buildArchitecture();
    this.buildShowroomBays();
    this.buildAtmosphericDust();
    this.bindEvents();
    this.updateResponsiveCameraTargets();
    this.camPos.copy(this.targetCamPos);
    this.camLook.copy(this.targetCamLook);

    this.loop();
  }

  private track<T extends { dispose: () => void }>(item: T): T {
    this.disposables.push(item);
    return item;
  }

  private buildArchitecture(): void {
    // Honed basalt stone floor texture
    const floorTex = this.track(createBasaltFloorTexture());
    const floorGeo = this.track(new THREE.PlaneGeometry(42, 30));
    const floorMat = this.track(
      new THREE.MeshStandardMaterial({
        map: floorTex,
        color: "#ffffff",
        roughness: 0.36,
        metalness: 0.32,
      }),
    );
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    this.scene.add(floor);

    // Fluted cast-concrete rear wall alcoves
    const concreteTex = this.track(createConcentricConcreteTexture());
    const backWallGeo = this.track(new THREE.PlaneGeometry(38, 12.5));
    const backWallMat = this.track(
      new THREE.MeshStandardMaterial({
        map: concreteTex,
        roughness: 0.78,
        metalness: 0.14,
      }),
    );
    const backWall = new THREE.Mesh(backWallGeo, backWallMat);
    backWall.position.set(0, 5.4, -6.4);
    this.scene.add(backWall);

    // Side wing architectural walls closing out endless emptiness
    const sideWallGeo = this.track(new THREE.PlaneGeometry(24, 12.5));
    [-16.5, 16.5].forEach((sx) => {
      const sw = new THREE.Mesh(sideWallGeo, backWallMat);
      sw.position.set(sx, 5.4, -1.5);
      sw.rotation.y = sx < 0 ? Math.PI / 2 : -Math.PI / 2;
      this.scene.add(sw);
    });

    // Dark structural cast-iron I-beam columns & horizontal brass lintels
    const colGeo = this.track(new THREE.BoxGeometry(0.36, 10.2, 0.56));
    const colMat = this.track(
      new THREE.MeshStandardMaterial({
        color: "#141311",
        metalness: 0.78,
        roughness: 0.34,
      }),
    );
    const brassStripGeo = this.track(new THREE.BoxGeometry(0.05, 10.2, 0.59));
    const brassMat = this.track(
      new THREE.MeshStandardMaterial({
        color: "#b99658",
        metalness: 0.88,
        roughness: 0.24,
      }),
    );

    [-9.2, -4.35, -1.45, 1.45, 4.35, 9.2].forEach((x) => {
      const col = new THREE.Mesh(colGeo, colMat);
      col.position.set(x, 5.0, -5.8);
      this.scene.add(col);
      const trim = new THREE.Mesh(brassStripGeo, brassMat);
      trim.position.set(x, 5.0, -5.77);
      this.scene.add(trim);
    });

    // Subtle warm bay wall wash behind showroom arc so dark motorcycles separate crisply
    const coveGeo = this.track(new THREE.BoxGeometry(20, 0.04, 0.08));
    const coveWashLight = new THREE.PointLight("#d8b06c", 3.6, 22, 1.4);
    coveWashLight.position.set(0, 3.6, -4.3);
    this.scene.add(coveWashLight);
    const coveBar = new THREE.Mesh(coveGeo, brassMat);
    coveBar.position.set(0, 0.06, -5.52);
    this.scene.add(coveBar);

    // Continuous brushed-brass gallery transom beam along rear bay header
    const transomGeo = this.track(new THREE.BoxGeometry(22, 0.14, 0.36));
    const transom = new THREE.Mesh(transomGeo, brassMat);
    transom.position.set(0, 4.65, -5.55);
    this.scene.add(transom);

    // Overhead structural steel ceiling truss lattice + suspended museum light gantries
    const trussGeo = this.track(new THREE.BoxGeometry(24, 0.18, 0.24));
    [-3.2, -0.4, 2.4].forEach((tz) => {
      const truss = new THREE.Mesh(trussGeo, colMat);
      truss.position.set(0, 5.18, tz);
      this.scene.add(truss);
    });

    const frameGeo = this.track(new THREE.BoxGeometry(2.85, 0.14, 0.96));
    const diffGeo = this.track(new THREE.PlaneGeometry(2.68, 0.78));
    const louvreGeo = this.track(new THREE.BoxGeometry(0.03, 0.08, 0.82));
    const bafflePositions = [-4.65, -1.55, 1.55, 4.65];

    bafflePositions.forEach((x) => {
      const frame = new THREE.Mesh(frameGeo, colMat);
      frame.position.set(x, 4.92, -0.45);
      this.scene.add(frame);

      // Louvred dark bronze fins inside softbox
      [-0.85, 0, 0.85].forEach((lx) => {
        const fin = new THREE.Mesh(louvreGeo, colMat);
        fin.position.set(x + lx, 4.84, -0.45);
        this.scene.add(fin);
      });

      const diffMat = this.track(
        new THREE.MeshBasicMaterial({
          color: "#f9f3e8",
          side: THREE.DoubleSide,
        }),
      );
      this.softboxMats.push(diffMat);
      const diffuser = new THREE.Mesh(diffGeo, diffMat);
      diffuser.rotation.x = Math.PI / 2;
      diffuser.position.set(x, 4.84, -0.45);
      this.scene.add(diffuser);

      const pLight = new THREE.PointLight("#ffebd0", 4.4, 15, 1.55);
      pLight.position.set(x, 4.45, 0.1);
      this.scene.add(pLight);
      this.keyLights.push(pLight);
    });
  }

  private buildShowroomBays(): void {
    const haloTex = this.track(createFloorHaloTexture());
    const plinthLowerGeo = this.track(new THREE.BoxGeometry(2.55, 0.09, 1.32));
    const plinthBaseGeo = this.track(new THREE.BoxGeometry(2.38, 0.15, 1.16));
    const plinthBrassGeo = this.track(new THREE.BoxGeometry(2.42, 0.025, 1.2));
    const plinthBaseMat = this.track(
      new THREE.MeshStandardMaterial({
        color: "#171715",
        roughness: 0.38,
        metalness: 0.68,
      }),
    );
    const plinthBrassMat = this.track(
      new THREE.MeshStandardMaterial({
        color: "#b99658",
        metalness: 0.88,
        roughness: 0.22,
      }),
    );

    const haloGeo = this.track(new THREE.PlaneGeometry(3.4, 2.2));
    const beamGeo = this.track(new THREE.ConeGeometry(1.45, 4.2, 24, 1, true));
    const planeGeo = this.track(new THREE.PlaneGeometry(1, 1));
    const targetHeight = 1.64;
    const plinthTopY = 0.24;

    // Gentle amphitheatre curve across 5 bays with clear nameplate clearance
    const xs = [-5.8, -2.9, 0, 2.9, 5.8];
    const zs = [-1.15, -0.46, 0.08, -0.46, -1.15];
    const yaws = [0.18, 0.09, 0, -0.09, -0.18];
    const wallHaloGeo = this.track(new THREE.PlaneGeometry(2.8, 2.2));

    this.bikes.slice(0, 5).forEach((bike, index) => {
      const baseX = xs[index] ?? (index - 2) * 2.7;
      const baseZ = zs[index] ?? 0;
      const yawY = yaws[index] ?? 0;

      const plinthGroup = new THREE.Group();
      plinthGroup.position.set(baseX, 0, baseZ);
      plinthGroup.rotation.y = yawY;

      // Subtle floor radial light pool beneath plinth
      const haloMat = this.track(
        new THREE.MeshBasicMaterial({
          map: haloTex,
          transparent: true,
          opacity: 0.48,
          depthWrite: false,
        }),
      );
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      haloMesh.rotation.x = -Math.PI / 2;
      haloMesh.position.y = 0.005;
      plinthGroup.add(haloMesh);

      const lowerStep = new THREE.Mesh(plinthLowerGeo, plinthBaseMat);
      lowerStep.position.y = 0.045;
      plinthGroup.add(lowerStep);

      const base = new THREE.Mesh(plinthBaseGeo, plinthBaseMat);
      base.position.y = 0.165;
      plinthGroup.add(base);

      const brassInlay = new THREE.Mesh(plinthBrassGeo, plinthBrassMat);
      brassInlay.position.y = plinthTopY;
      plinthGroup.add(brassInlay);

      // Warm rim wall-wash directly behind each motorcycle silhouette
      const wallHaloMat = this.track(
        new THREE.MeshBasicMaterial({
          map: haloTex,
          color: "#d4b070",
          transparent: true,
          opacity: 0.28,
          depthWrite: false,
        }),
      );
      const wallHalo = new THREE.Mesh(wallHaloGeo, wallHaloMat);
      wallHalo.position.set(0, 1.32, -0.68);
      plinthGroup.add(wallHalo);

      this.scene.add(plinthGroup);

      // Authentic high-res photographic cutout plane mounted flush onto the plinth
      const bikeMat = this.track(
        new THREE.MeshBasicMaterial({
          transparent: true,
          alphaTest: 0.05,
          side: THREE.DoubleSide,
          depthWrite: true,
        }),
      );
      const bikePlane = new THREE.Mesh(planeGeo, bikeMat);
      const contactY = plinthTopY + targetHeight * (0.5 - bike.groundOffsetRatio);
      bikePlane.position.set(baseX, contactY, baseZ + 0.02);
      bikePlane.rotation.y = yawY;
      bikePlane.userData = { slug: bike.slug, baseY: contactY };
      this.scene.add(bikePlane);

      // Subtle mirror reflection beneath plinth
      const reflMat = this.track(
        new THREE.MeshBasicMaterial({
          transparent: true,
          opacity: 0.14,
          depthWrite: false,
          side: THREE.DoubleSide,
        }),
      );
      const reflectionPlane = new THREE.Mesh(planeGeo, reflMat);
      reflectionPlane.scale.y = -1;
      reflectionPlane.rotation.y = yawY;
      reflectionPlane.position.set(
        baseX,
        -targetHeight * (0.5 - bike.groundOffsetRatio) + 0.02,
        baseZ + 0.02,
      );
      this.scene.add(reflectionPlane);

      this.texCache.load(bike.heroImage, (tex, w, h) => {
        if (this.disposed) return;
        applyTextureAspect(bikePlane, tex, w, h, targetHeight);
        applyTextureAspect(reflectionPlane, tex, w, h, targetHeight);
        reflectionPlane.scale.y = -Math.abs(reflectionPlane.scale.y);
      });

      const spotLight = new THREE.SpotLight("#fff2dd", 5.4, 11, Math.PI / 5.5, 0.55, 1.5);
      spotLight.position.set(baseX, 4.35, baseZ + 1.85);
      spotLight.target = bikePlane;
      this.scene.add(spotLight);

      // Soft translucent overhead light cone aura
      const beamMat = this.track(
        new THREE.MeshBasicMaterial({
          color: "#f2dec0",
          transparent: true,
          opacity: 0.028,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      );
      const beamMesh = new THREE.Mesh(beamGeo, beamMat);
      beamMesh.position.set(baseX, 2.55, baseZ);
      this.scene.add(beamMesh);

      this.slots.push({
        bike,
        index,
        baseX,
        baseZ,
        yawY,
        bikePlane,
        reflectionPlane,
        plinthGroup,
        spotLight,
        beamMesh,
        haloMesh,
        targetHeight,
      });
    });
  }

  private buildAtmosphericDust(): void {
    if (this.reducedMotion) return;
    const count = 80;
    const positions = new Float32Array(count * 3);
    this.dustBaseY = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15;
      const y = 0.4 + Math.random() * 4.1;
      positions[i * 3 + 1] = y;
      this.dustBaseY[i] = y;
      positions[i * 3 + 2] = -3.8 + Math.random() * 6.5;
    }
    const geo = this.track(new THREE.BufferGeometry());
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const mat = this.track(
      new THREE.PointsMaterial({
        color: "#e3c58e",
        size: 0.028,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
      }),
    );
    this.dustPoints = new THREE.Points(geo, mat);
    this.scene.add(this.dustPoints);
  }

  private updateResponsiveCameraTargets(): void {
    const w = this.container.clientWidth || 1280;
    const isPortrait = w < 768;
    const activeSlug = this.selectedSlug ?? this.focusSlug;
    const activeSlot = activeSlug ? this.slots.find((s) => s.bike.slug === activeSlug) : undefined;

    this.camera.fov = isPortrait ? 58 : 42;
    this.camera.updateProjectionMatrix();

    if (this.selectedSlug && activeSlot) {
      this.targetCamPos.set(
        activeSlot.baseX + this.dragTiltX * 0.45,
        isPortrait ? 1.52 : 1.42,
        activeSlot.baseZ + (isPortrait ? 4.35 : 3.45),
      );
      this.targetCamLook.set(activeSlot.baseX, isPortrait ? 0.94 : 1.0, activeSlot.baseZ);
      return;
    }

    if (this.focusSlug && activeSlot && !isPortrait) {
      // Smooth glide toward hovered/focused exhibition bay without triggering modal until clicked
      this.targetCamPos.set(
        activeSlot.baseX * 0.72 + this.walkOrbitX * 0.65,
        1.92,
        activeSlot.baseZ + 6.45,
      );
      this.targetCamLook.set(activeSlot.baseX * 0.85, 1.02, activeSlot.baseZ);
      return;
    }

    if (isPortrait) {
      this.targetCamPos.set(this.walkOrbitX * 0.75, 2.55, 14.1);
      this.targetCamLook.set(0, 0.88, -0.5);
    } else {
      this.targetCamPos.set(this.pointer.x * 0.42 + this.walkOrbitX, 2.18, 12.65);
      this.targetCamLook.set(this.walkOrbitX * 0.35, 1.02, -0.45);
    }
  }

  public setFocusBay(slug: string | null): void {
    this.focusSlug = slug;
    if (!slug) this.walkOrbitX = 0;
    this.updateResponsiveCameraTargets();
  }

  public setSelectedBike(slug: string | null): void {
    this.selectedSlug = slug;
    this.dragTiltX = 0;
    this.updateResponsiveCameraTargets();
  }

  public setLightingMode(mode: LightingMode): void {
    this.lightingMode = mode;
    const isAtelier = mode === "atelier";
    const isDusk = mode === "dusk";

    this.softboxMats.forEach((m) =>
      m.color.set(isAtelier ? "#e5b865" : isDusk ? "#6e7a8c" : "#f9f3e8"),
    );
    this.keyLights.forEach((l) => {
      l.color.set(isAtelier ? "#e0a94c" : isDusk ? "#94a6be" : "#ffebd0");
      l.intensity = isAtelier ? 5.6 : isDusk ? 2.6 : 4.4;
    });
    this.ambientLight.intensity = isAtelier ? 0.34 : isDusk ? 0.22 : 0.46;
  }

  public switchBikeVariantTexture(slug: string, imageUrl: string): void {
    const slot = this.slots.find((s) => s.bike.slug === slug);
    if (!slot) return;
    this.texCache.load(imageUrl, (tex, w, h) => {
      if (this.disposed) return;
      applyTextureAspect(slot.bikePlane, tex, w, h, slot.targetHeight);
      applyTextureAspect(slot.reflectionPlane, tex, w, h, slot.targetHeight);
      slot.reflectionPlane.scale.y = -Math.abs(slot.reflectionPlane.scale.y);
    });
  }

  public applyInspectorTilt(deltaX: number): void {
    this.dragTiltX = Math.max(-1.6, Math.min(1.6, this.dragTiltX + deltaX * 0.008));
    this.updateResponsiveCameraTargets();
  }

  public setSleeping(sleeping: boolean): void {
    this.sleeping = sleeping;
    if (!sleeping) {
      this.clock.getDelta();
    }
  }

  private handlePointerDown = (e: PointerEvent) => {
    this.isPointerDown = true;
    this.dragStartX = e.clientX;
    this.draggedDist = 0;
  };

  private handlePointerUp = () => {
    this.isPointerDown = false;
  };

  private handlePointerMove = (e: PointerEvent) => {
    const rect = this.container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    if (this.isPointerDown && !this.selectedSlug) {
      const dx = e.clientX - this.dragStartX;
      this.dragStartX = e.clientX;
      this.draggedDist += Math.abs(dx);
      this.walkOrbitX = Math.max(-2.6, Math.min(2.6, this.walkOrbitX - dx * 0.008));
    }

    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    if (!this.selectedSlug) {
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.slots.map((s) => s.bikePlane));
      const hitSlug = (hits[0]?.object.userData?.slug as string | undefined) ?? null;
      if (hitSlug !== this.hoveredSlug) {
        this.hoveredSlug = hitSlug;
        this.onHoverBike(hitSlug);
        this.container.style.cursor = hitSlug ? "pointer" : this.isPointerDown ? "grabbing" : "grab";
      }
      this.updateResponsiveCameraTargets();
    }
  };

  private handleClick = (e: MouseEvent) => {
    if (this.selectedSlug || this.draggedDist > 10) return;
    const rect = this.container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const ndc = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1,
    );
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.slots.map((s) => s.bikePlane));
    const hitSlug = hits[0]?.object.userData?.slug as string | undefined;
    if (hitSlug) {
      this.onSelectBike(hitSlug);
    }
  };

  private handlePageHide = () => {
    this.dispose();
  };

  private bindEvents(): void {
    this.container.addEventListener("pointerdown", this.handlePointerDown);
    window.addEventListener("pointerup", this.handlePointerUp);
    this.container.addEventListener("pointermove", this.handlePointerMove);
    this.container.addEventListener("click", this.handleClick);
    window.addEventListener("pagehide", this.handlePageHide);

    let lastW = 0;
    let lastH = 0;
    this.resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || !this.renderer || this.disposed) return;
      const w = Math.round(Math.max(entry.contentRect.width, 320));
      const h = Math.round(Math.max(entry.contentRect.height, 320));
      if (w === lastW && h === lastH) return;
      lastW = w;
      lastH = h;
      this.camera.aspect = w / h;
      this.renderer.setSize(w, h, false);
      this.updateResponsiveCameraTargets();
    });
    this.resizeObserver.observe(this.container);
  }

  private loop = (): void => {
    if (this.disposed) return;
    this.rafId = window.requestAnimationFrame(this.loop);
    if (this.sleeping || !this.renderer) return;

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;
    const damp = this.reducedMotion ? 1 : Math.min(1, dt * 5.6);

    this.camPos.lerp(this.targetCamPos, damp);
    this.camLook.lerp(this.targetCamLook, damp);
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camLook);

    for (const slot of this.slots) {
      const isHighlighted =
        this.hoveredSlug === slot.bike.slug ||
        this.selectedSlug === slot.bike.slug ||
        this.focusSlug === slot.bike.slug;
      const baseY = Number(slot.bikePlane.userData.baseY ?? 0.9);
      const lift = !this.reducedMotion && isHighlighted ? 0.065 : 0;
      slot.bikePlane.position.y += (baseY + lift - slot.bikePlane.position.y) * Math.min(1, dt * 8);
      slot.spotLight.intensity +=
        ((isHighlighted ? 9.2 : 5.2) - slot.spotLight.intensity) * Math.min(1, dt * 6);
      const beamMat = slot.beamMesh.material as THREE.MeshBasicMaterial;
      beamMat.opacity +=
        ((isHighlighted ? 0.075 : 0.025) - beamMat.opacity) * Math.min(1, dt * 6);
      const haloMat = slot.haloMesh.material as THREE.MeshBasicMaterial;
      haloMat.opacity +=
        ((isHighlighted ? 0.78 : 0.42) - haloMat.opacity) * Math.min(1, dt * 6);
    }

    if (this.dustPoints && this.dustBaseY && !this.reducedMotion) {
      const attr = this.dustPoints.geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < this.dustBaseY.length; i++) {
        const y = (this.dustBaseY[i] ?? 1) + Math.sin(elapsed * 0.45 + i) * 0.14;
        attr.setY(i, y);
      }
      attr.needsUpdate = true;
    }

    this.renderer.render(this.scene, this.camera);

    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (w >= 768 && !this.selectedSlug) {
      const projected: ProjectedBadge[] = this.slots.map((slot) => {
        const anchor = new THREE.Vector3(slot.baseX, 2.04, slot.baseZ);
        anchor.project(this.camera);
        return {
          slug: slot.bike.slug,
          x: (anchor.x * 0.5 + 0.5) * w,
          y: (-anchor.y * 0.5 + 0.5) * h,
          visible: anchor.z < 1 && anchor.z > -1,
        };
      });
      this.onProjectBadges(projected);
    }
  };

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.container.removeEventListener("pointerdown", this.handlePointerDown);
    window.removeEventListener("pointerup", this.handlePointerUp);
    this.container.removeEventListener("pointermove", this.handlePointerMove);
    this.container.removeEventListener("click", this.handleClick);
    window.removeEventListener("pagehide", this.handlePageHide);

    for (const item of this.disposables) {
      try {
        item.dispose();
      } catch {
        // Ignore already-disposed items
      }
    }
    this.disposables = [];

    if (this.renderer) {
      const dom = this.renderer.domElement;
      try {
        this.renderer.dispose();
        this.renderer.forceContextLoss();
      } catch {
        // Ignore cleanup failures
      }
      dom.parentElement?.removeChild(dom);
      this.renderer = null;
    }
    this.texCache.dispose();
  }
}
