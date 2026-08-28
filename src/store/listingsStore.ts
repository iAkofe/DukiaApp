import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Property } from '../types';
import { mockProperties } from '../data/mockData';

interface ListingsState {
  // User-created listings (persisted). Seed listings live in mockData.
  userListings: Property[];
  addListing: (listing: Omit<Property, 'id' | 'createdAt'>) => Property;
  updateListing: (id: number, patch: Partial<Property>) => void;
  removeListing: (id: number) => void;
}

let nextId = 1000;

export const useListingsStore = create<ListingsState>()(
  persist(
    (set) => ({
      userListings: [],
      addListing: (listing) => {
        const created: Property = {
          ...listing,
          id: nextId++,
          createdAt: new Date().toISOString().slice(0, 10),
        };
        set((state) => ({ userListings: [created, ...state.userListings] }));
        return created;
      },
      updateListing: (id, patch) =>
        set((state) => ({
          userListings: state.userListings.map((l) => (l.id === id ? { ...l, ...patch } : l)),
        })),
      removeListing: (id) =>
        set((state) => ({ userListings: state.userListings.filter((l) => l.id !== id) })),
    }),
    {
      name: 'dukia-listings',
      onRehydrateStorage: () => (state) => {
        // Keep the id counter ahead of any persisted listings.
        const maxId = Math.max(1000, ...(state?.userListings.map((l) => l.id) ?? [1000]));
        nextId = maxId + 1;
      },
    }
  )
);

/** All listings: user-created first, then the seed catalogue. */
export function useAllListings(): Property[] {
  const userListings = useListingsStore((s) => s.userListings);
  return [...userListings, ...mockProperties];
}

/** Look up a single listing across user + seed data. */
export function findListing(id: number, userListings: Property[]): Property | undefined {
  return [...userListings, ...mockProperties].find((p) => p.id === id);
}
