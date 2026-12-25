"use client";

import * as THREE from "three";
import type { PavilionChapter } from "@/data/pavilion";
import { applyTextureAspect, createEngineTextureCache, type EngineTextureCache } from "./textureCache";

interface PavilionEngineOptions {
  container: HTMLElement;
  chapters: PavilionChapter[];
  reducedMotion: boolean;
  onWebGLFailure: () => void;
}

const ROOM_MOOD_COLORS = ["#b99658", "#7aa2be", "#b83b36", "#d8cfbe"] as const;

function createWallWashTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#11100e";
    ctx.fillRect(0, 0, 256, 256);
    const grad = ctx.createRadialGradient(128, 96, 8, 128, 112, 145);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.24)");
    grad.addColorStop(0.55, "rgba(255, 255, 255, 0.08)");
    grad.addColorStop(1, "rgba(17, 16, 14, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPlacardTexture(chapter: PavilionChapter, accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 220;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#141311";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 3;
    ctx.strokeRect(6, 6, canvas.width - 12, canvas.height - 12);

    ctx.fillStyle = accentHex;
    ctx.font = "700 18px monospace";
    ctx.fillText(`${chapter.chapterNumber}  ·  ${chapter.eraLabel}`, 28, 42);

    ctx.fillStyle = "#f9f7f2";
    ctx.font = "900 32px sans-serif";
    ctx.fillText(chapter.title.toUpperCase(), 28, 86);

    ctx.fillStyle = "#d9d0c1";
    ctx.font = "400 18px sans-serif";
    ctx.fillText(chapter.subtitle.slice(0, 74), 28, 126);

    ctx.fillStyle = "#a49d92";
    ctx.font = "400 15px monospace";
    ctx.fillText(`${chapter.locationLabel.slice(0, 56)}`, 28, 160);
    ctx.fillText(`Credit: ${chapter.imageCredit} (${chapter.license})`, 28, 188);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRoomTotemTexture(chapter: PavilionChapter, accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 480;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#12110f";
    ctx.fillRect(0, 0, 320, 480);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, 300, 460);

    ctx.fillStyle = accentHex;
    ctx.font = "700 18px monospace";
    ctx.fillText("ARCHIVE EXHIBIT", 28, 56);

    ctx.fillStyle = "#f9f7f2";
    ctx.font = "900 44px sans-serif";
    ctx.fillText(chapter.chapterNumber, 28, 114);

    ctx.fillStyle = "#d9d0c1";
    ctx.font = "700 16px sans-serif";
    ctx.fillText(chapter.eraLabel, 28, 152);

    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.fillRect(28, 174, 264, 2);

    ctx.fillStyle = "#c9c1b4";
    ctx.font = "400 14px monospace";
    chapter.verifiedDates.slice(0, 4).forEach((line, idx) => {
      ctx.fillText(line.slice(0, 32), 28, 214 + idx * 34);
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class PavilionEngine {
  private container: HTMLElement;
  private chapters: PavilionChapter[];
  private reducedMotion: boolean;

  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private disposables: Array<{ dispose: () => void }> = [];
  private texCache: EngineTextureCache = createEngineTextureCache();
  private resizeObserver: ResizeObserver | null = null;
  private rafId: number | null = null;
  private clock = new THREE.Clock();

  private activeIndex = 0;
  private targetZ = 4.35;
  private currentZ = 4.35;
  private pointerX = 0;
  private sleeping = false;
  private disposed = false;

  constructor(opts: PavilionEngineOptions) {
    this.container = opts.container;
    this.chapters = opts.chapters;
    this.reducedMotion = opts.reducedMotion;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color("#0b0b0a");
    this.scene.fog = new THREE.Fog("#0b0b0a", 9, 40);

    const w = Math.max(opts.container.clientWidth, 320);
    const h = Math.max(opts.container.clientHeight, 320);
    this.camera = new THREE.PerspectiveCamera(w < 768 ? 60 : 46, w / h, 0.1, 80);
    this.scene.add(new THREE.AmbientLight("#f1ede4", 0.56));

    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      if (!gl) {
        opts.onWebGLFailure();
        return;
      }
      this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      this.renderer.setSize(w, h, false);
      canvas.className = "pavilion-canvas";
      canvas.setAttribute("aria-label", "3D Heritage Exhibition Corridor");
      this.container.prepend(canvas);
    } catch {
      opts.onWebGLFailure();
      return;
    }

    this.buildCorridor();
    this.bindEvents();
    this.loop();
  }

  private track<T extends { dispose: () => void }>(item: T): T {
    this.disposables.push(item);
    return item;
  }

  private buildCorridor(): void {
    const floorGeo = this.track(new THREE.PlaneGeometry(18, 76));
    const floorMat = this.track(
      new THREE.MeshStandardMaterial({ color: "#131210", roughness: 0.4, metalness: 0.32 }),
    );
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.z = -24;
    this.scene.add(floor);

    const railGeo = this.track(new THREE.BoxGeometry(0.055, 0.015, 70));
    const brassMat = this.track(
      new THREE.MeshStandardMaterial({ color: "#b99658", metalness: 0.86, roughness: 0.24 }),
    );
    [-2.45, 2.45].forEach((x) => {
      const rail = new THREE.Mesh(railGeo, brassMat);
      rail.position.set(x, 0.008, -24);
      this.scene.add(rail);
    });

    const ribMat = this.track(
      new THREE.MeshStandardMaterial({ color: "#191815", metalness: 0.65, roughness: 0.38 }),
    );
    const postGeo = this.track(new THREE.BoxGeometry(0.34, 6.4, 0.48));
    const beamGeo = this.track(new THREE.BoxGeometry(11.4, 0.38, 0.48));
    const planeGeo = this.track(new THREE.PlaneGeometry(1, 1));
    const alcoveGeo = this.track(new THREE.PlaneGeometry(7.2, 5.6));
    const ceilingLightGeo = this.track(new THREE.PlaneGeometry(3.2, 0.55));
    const wallPanelGeo = this.track(new THREE.PlaneGeometry(12, 6.4));

    const wallWashTex = this.track(createWallWashTexture());
    const sideMat = this.track(
      new THREE.MeshStandardMaterial({ color: "#141311", roughness: 0.85, metalness: 0.12 }),
    );

    this.chapters.forEach((chapter, idx) => {
      const roomZ = -idx * 14;
      const accentHex = ROOM_MOOD_COLORS[idx % ROOM_MOOD_COLORS.length] ?? "#b99658";

      // Structural portal archway
      [-5.5, 5.5].forEach((px) => {
        const post = new THREE.Mesh(postGeo, ribMat);
        post.position.set(px, 3.2, roomZ + 3.2);
        this.scene.add(post);
      });
      const beam = new THREE.Mesh(beamGeo, ribMat);
      beam.position.set(0, 6.2, roomZ + 3.2);
      this.scene.add(beam);

      // Warm illuminated overhead gallery light fixture
      const ceilMat = this.track(
        new THREE.MeshBasicMaterial({ color: accentHex, side: THREE.DoubleSide }),
      );
      const ceil = new THREE.Mesh(ceilingLightGeo, ceilMat);
      ceil.rotation.x = Math.PI / 2;
      ceil.position.set(0, 5.95, roomZ - 0.6);
      this.scene.add(ceil);

      // Side gallery walls bounding the room instead of black void
      [-5.7, 5.7].forEach((wx) => {
        const wall = new THREE.Mesh(wallPanelGeo, sideMat);
        wall.position.set(wx, 3.2, roomZ - 2.2);
        wall.rotation.y = wx < 0 ? Math.PI / 2 : -Math.PI / 2;
        this.scene.add(wall);
      });

      // Illuminated mural side + opposite architectural milestone totem
      const side = idx % 2 === 0 ? -1 : 1;
      const muralX = side * 2.55;
      const muralZ = roomZ - 2.4;
      const yaw = side === -1 ? 0.3 : -0.3;

      // Illuminated alcove wall-wash directly behind mural (shared texture, room tint)
      const washMat = this.track(
        new THREE.MeshBasicMaterial({ map: wallWashTex, color: accentHex, transparent: true }),
      );
      const alcoveWash = new THREE.Mesh(alcoveGeo, washMat);
      alcoveWash.position.set(muralX * 1.12, 2.85, muralZ - 0.45);
      alcoveWash.rotation.y = yaw;
      this.scene.add(alcoveWash);

      const muralMat = this.track(new THREE.MeshBasicMaterial({ side: THREE.FrontSide }));
      const muralMesh = new THREE.Mesh(planeGeo, muralMat);
      muralMesh.position.set(muralX, 2.88, muralZ);
      muralMesh.rotation.y = yaw;
      this.scene.add(muralMesh);

      this.texCache.load(chapter.image, (tex, w, h) => {
        if (this.disposed) return;
        applyTextureAspect(muralMesh, tex, w, h, 2.55);
      });

      const placardTex = this.track(createPlacardTexture(chapter, accentHex));
      const placardGeo = this.track(new THREE.PlaneGeometry(3.25, 0.92));
      const placardMat = this.track(new THREE.MeshBasicMaterial({ map: placardTex }));
      const placard = new THREE.Mesh(placardGeo, placardMat);
      placard.position.set(muralX, 1.32, muralZ + 0.08);
      placard.rotation.y = yaw;
      this.scene.add(placard);

      // Opposite archival milestone stele pedestal offset clear of HUD plaque
      const totemTex = this.track(createRoomTotemTexture(chapter, accentHex));
      const totemGeo = this.track(new THREE.BoxGeometry(1.65, 2.45, 0.16));
      const totemMat = this.track(new THREE.MeshBasicMaterial({ map: totemTex }));
      const totem = new THREE.Mesh(totemGeo, totemMat);
      totem.position.set(-side * 3.75, 2.15, muralZ - 1.55);
      totem.rotation.y = -yaw * 1.1;
      this.scene.add(totem);

      const spot = new THREE.PointLight(accentHex, 7.2, 16, 1.35);
      spot.position.set(0, 4.9, roomZ + 0.4);
      this.scene.add(spot);
    });
  }

  public setChapter(index: number): void {
    const safe = Math.max(0, Math.min(this.chapters.length - 1, index));
    this.activeIndex = safe;
    this.targetZ = -safe * 14 + 4.35;
  }

  public setSleeping(sleeping: boolean): void {
    this.sleeping = sleeping;
    if (!sleeping) this.clock.getDelta();
  }

  private handlePointerMove = (e: PointerEvent) => {
    const rect = this.container.getBoundingClientRect();
    if (!rect.width) return;
    this.pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
  };

  private handlePageHide = () => {
    this.dispose();
  };

  private bindEvents(): void {
    this.container.addEventListener("pointermove", this.handlePointerMove);
    window.addEventListener("pagehide", this.handlePageHide);

    let lastW = 0;
    let lastH = 0;
    this.resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || !this.renderer || this.disposed) return;
      const w = Math.round(Math.max(entry.contentRect.width, 320));
      const h = Math.round(Math.max(entry.contentRect.height, 260));
      if (w === lastW && h === lastH) return;
      lastW = w;
      lastH = h;
      this.camera.aspect = w / h;
      this.camera.fov = w < 768 ? 60 : 46;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h, false);
    });
    this.resizeObserver.observe(this.container);
  }

  private loop = (): void => {
    if (this.disposed) return;
    this.rafId = window.requestAnimationFrame(this.loop);
    if (this.sleeping || !this.renderer) return;

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const damp = this.reducedMotion ? 1 : Math.min(1, dt * 4.2);
    this.currentZ += (this.targetZ - this.currentZ) * damp;

    const lookSide = this.activeIndex % 2 === 0 ? -0.45 : 0.45;
    this.camera.position.set(this.pointerX * 0.35, 1.9, this.currentZ);
    this.camera.lookAt(lookSide, 1.72, this.currentZ - 6.8);

    this.renderer.render(this.scene, this.camera);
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
    this.container.removeEventListener("pointermove", this.handlePointerMove);
    window.removeEventListener("pagehide", this.handlePageHide);

    for (const d of this.disposables) {
      try {
        d.dispose();
      } catch {
        // Ignore disposed resources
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
