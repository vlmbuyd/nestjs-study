import { create } from "zustand";

interface StoreState {
  count: number;
  increment: () => void;
  doubleCount: () => void;
  getCount: () => void;

  username: string;
  addUsername: () => void;
}

const useAppStore = create<StoreState>((set, get) => ({
  count: 0,
  username: "user1",

  increment: () =>
    set((state) => ({
      count: state.count + 1,
    })),
  doubleCount: () => set((state) => ({ count: state.count * 2 })),
  getCount: () => {
    const state = get();
    const { count } = state;
    console.log(count);
  },

  addUsername: () => {
    set((state) => ({ username: state.username + "!" }));
  },
}));

export default useAppStore;
