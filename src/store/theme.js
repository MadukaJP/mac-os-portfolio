import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

const THEME_STORAGE_KEY = "theme";

// What user picked: "light", "dark", or "system"
// But actual applied theme is only "light" or "dark"
export const THEME_VALUES = ["light", "dark", "system"];

// Helper: get actual system theme
function getSystemTheme() {
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? "dark" : "light";
  }
  return "light";
}

// Read user's choice (persisted), default to "system"
function getInitialUserChoice() {
  if (typeof window !== "undefined") {
    const persistedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (THEME_VALUES.includes(persistedTheme)) {
      return persistedTheme;
    }
  }
  return "system";
}

// Always returns "light" or "dark"
function resolveTheme(userChoice) {
  return userChoice === "system" ? getSystemTheme() : userChoice;
}

// Actually apply "light" or "dark" to html
function applyTheme(userChoice) {
  const resolved = resolveTheme(userChoice);
  if (typeof window !== "undefined" && window.document && window.document.documentElement) {
    window.document.documentElement.classList.remove("dark", "light");
    window.document.documentElement.classList.add(resolved);
  }
}

const useThemeStore = create(
  immer((set, get) => ({
    userTheme: getInitialUserChoice(), // user's preference: "light", "dark", or "system"

    setTheme: (newTheme) => {
      set((state) => {
        if (THEME_VALUES.includes(newTheme)) {
          state.userTheme = newTheme;
          if (typeof window !== "undefined") {
            window.localStorage.setItem(THEME_STORAGE_KEY, newTheme);
          }
          applyTheme(newTheme);
        }
      });
    },

    // Only toggles between "light" and "dark", switches mode and saves as userTheme
    toggleTheme: () => {
      set((state) => {
        const currentResolved = resolveTheme(state.userTheme);
        let newTheme = currentResolved === "dark" ? "light" : "dark";
        state.userTheme = newTheme;
        if (typeof window !== "undefined") {
          window.localStorage.setItem(THEME_STORAGE_KEY, newTheme);
        }
        applyTheme(newTheme);
      });
    },

    // Returns either "light" or "dark" (the effective mode)
    getResolvedTheme: () => {
      return resolveTheme(get().userTheme);
    },

    // Always returns user's preference: "light", "dark", or "system"
    getUserTheme: () => get().userTheme,
  }))
);

// Sync applied theme (html class) on load and system change
if (typeof window !== "undefined") {
  const store = useThemeStore.getState();
  applyTheme(store.userTheme);

  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener("change", () => {
      const userTheme = useThemeStore.getState().userTheme;
      if (userTheme === "system") {
        applyTheme("system");
      }
    });
  }
}

export default useThemeStore;