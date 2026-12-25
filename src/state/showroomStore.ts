"use client";

import { useSyncExternalStore } from "react";

export interface GarageEntry {
  slug: string;
  colorName: string;
  addedAt: string;
}

export interface ShowroomStoreSnapshot {
  garage: GarageEntry[];
  recentBikeSlugs: string[];
  compareSlugs: string[];
  activeModal: null | {
    type: "enquiry";
    modelSlug?: string;
    enquiryType?: "test_ride" | "reown_exchange" | "model_enquiry" | "general_support";
    dealerName?: string;
    city?: string;
  };
  garageOpen: boolean;
}

const STORAGE_KEY = "re_flagship_store_v2";

const DEFAULT_SNAPSHOT: ShowroomStoreSnapshot = {
  garage: [],
  recentBikeSlugs: [],
  compareSlugs: ["classic-350", "himalayan-450"],
  activeModal: null,
  garageOpen: false,
};

let state: ShowroomStoreSnapshot = DEFAULT_SNAPSHOT;
let hydrated = false;
const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) l();
}

function persist() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        garage: state.garage,
        recentBikeSlugs: state.recentBikeSlugs,
        compareSlugs: state.compareSlugs,
      }),
    );
  } catch {
    // Ignore storage quota / private mode restrictions safely
  }
}

export function hydrateShowroomStore() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Partial<ShowroomStoreSnapshot>;
    state = {
      ...state,
      garage: Array.isArray(parsed.garage) ? parsed.garage.slice(0, 12) : state.garage,
      recentBikeSlugs: Array.isArray(parsed.recentBikeSlugs)
        ? parsed.recentBikeSlugs.filter((s): s is string => typeof s === "string").slice(0, 6)
        : state.recentBikeSlugs,
      compareSlugs: Array.isArray(parsed.compareSlugs)
        ? parsed.compareSlugs.filter((s): s is string => typeof s === "string").slice(0, 3)
        : state.compareSlugs,
    };
    emit();
  } catch {
    // Corrupt JSON ignored safely
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (typeof window !== "undefined" && !hydrated) {
    queueMicrotask(hydrateShowroomStore);
  }
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): ShowroomStoreSnapshot {
  return state;
}

function getServerSnapshot(): ShowroomStoreSnapshot {
  return DEFAULT_SNAPSHOT;
}

export function useShowroomStore(): ShowroomStoreSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export const showroomActions = {
  toggleGarage(open?: boolean) {
    state = { ...state, garageOpen: open ?? !state.garageOpen };
    emit();
  },
  addToGarage(slug: string, colorName: string) {
    const filtered = state.garage.filter((g) => g.slug !== slug);
    state = {
      ...state,
      garage: [{ slug, colorName, addedAt: new Date().toISOString() }, ...filtered].slice(0, 12),
    };
    persist();
    emit();
  },
  removeFromGarage(slug: string) {
    state = {
      ...state,
      garage: state.garage.filter((g) => g.slug !== slug),
    };
    persist();
    emit();
  },
  recordRecentBike(slug: string) {
    const next = [slug, ...state.recentBikeSlugs.filter((s) => s !== slug)].slice(0, 6);
    state = { ...state, recentBikeSlugs: next };
    persist();
    emit();
  },
  toggleCompareSlug(slug: string) {
    const exists = state.compareSlugs.includes(slug);
    let next: string[];
    if (exists) {
      next = state.compareSlugs.filter((s) => s !== slug);
    } else if (state.compareSlugs.length >= 3) {
      next = [...state.compareSlugs.slice(1), slug];
    } else {
      next = [...state.compareSlugs, slug];
    }
    state = { ...state, compareSlugs: next };
    persist();
    emit();
  },
  setCompareSlugs(slugs: string[]) {
    state = { ...state, compareSlugs: Array.from(new Set(slugs)).slice(0, 3) };
    persist();
    emit();
  },
  openEnquiryModal(opts?: {
    modelSlug?: string;
    enquiryType?: "test_ride" | "reown_exchange" | "model_enquiry" | "general_support";
    dealerName?: string;
    city?: string;
  }) {
    state = {
      ...state,
      activeModal: {
        type: "enquiry",
        modelSlug: opts?.modelSlug,
        enquiryType: opts?.enquiryType ?? "test_ride",
        dealerName: opts?.dealerName,
        city: opts?.city,
      },
    };
    emit();
  },
  closeModal() {
    state = { ...state, activeModal: null };
    emit();
  },
};
