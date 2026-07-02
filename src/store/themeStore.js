import { create } from "zustand";

export const useThemeStore = create((set) => ({

    theme: "light",

    changeTheme: () => 
        set((state) => ({
            theme:
              state.theme === "light"
              ? "dark"
              : "light"
        }))

}));