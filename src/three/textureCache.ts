"use client";

import * as THREE from "three";

type LoadedEntry = {
  texture: THREE.Texture;
  width: number;
  height: number;
};

type TexCallback = (texture: THREE.Texture, width: number, height: number) => void;

export interface EngineTextureCache {
  load: (url: string, onLoad: TexCallback) => void;
  dispose: () => void;
}

export function createEngineTextureCache(): EngineTextureCache {
  const loadedCache = new Map<string, LoadedEntry>();
  const pendingCallbacks = new Map<string, TexCallback[]>();
  const loader = new THREE.TextureLoader();
  let disposed = false;

  return {
    load(url: string, onLoad: TexCallback): void {
      if (disposed) return;
      const existing = loadedCache.get(url);
      if (existing) {
        onLoad(existing.texture, existing.width, existing.height);
        return;
      }

      const pending = pendingCallbacks.get(url);
      if (pending) {
        pending.push(onLoad);
        return;
      }

      pendingCallbacks.set(url, [onLoad]);
      loader.load(
        url,
        (tex) => {
          if (disposed) {
            tex.dispose();
            return;
          }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.generateMipmaps = true;
          const img = tex.image as { width?: number; height?: number } | undefined;
          const width = img?.width && img.width > 0 ? img.width : 1600;
          const height = img?.height && img.height > 0 ? img.height : 1000;

          loadedCache.set(url, { texture: tex, width, height });
          const callbacks = pendingCallbacks.get(url) ?? [];
          pendingCallbacks.delete(url);
          for (const cb of callbacks) {
            cb(tex, width, height);
          }
        },
        undefined,
        () => {
          pendingCallbacks.delete(url);
        },
      );
    },

    dispose(): void {
      disposed = true;
      for (const entry of loadedCache.values()) {
        try {
          entry.texture.dispose();
        } catch {
          // Ignore already disposed textures
        }
      }
      loadedCache.clear();
      pendingCallbacks.clear();
    },
  };
}

export function applyTextureAspect(
  mesh: THREE.Mesh,
  tex: THREE.Texture,
  width: number,
  height: number,
  targetHeight: number,
): void {
  const mat = mesh.material as THREE.MeshBasicMaterial | THREE.MeshStandardMaterial;
  mat.map = tex;
  mat.needsUpdate = true;
  const aspect = width > 0 && height > 0 ? width / height : 1.6;
  mesh.scale.set(targetHeight * aspect, targetHeight, 1);
}
