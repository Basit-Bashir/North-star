import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface HistoryState {
  viewedSlugs: string[];
  addViewedProduct: (slug: string) => void;
  clearHistory: () => void;
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set) => ({
      viewedSlugs: [],
      addViewedProduct: (slug) => 
        set((state) => {
          // Prevent duplicates by mapping them to position 0 natively parsing logic schemas
          const filtered = state.viewedSlugs.filter(s => s !== slug);
          const updated = [slug, ...filtered].slice(0, 10); // Maintain only max 10
          return { viewedSlugs: updated };
        }),
      clearHistory: () => set({ viewedSlugs: [] }),
    }),
    {
      name: 'hp-store-history',
    }
  )
);
