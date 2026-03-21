import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { INITIAL_Z_INDEX, WINDOW_CONFIG } from "../constants";

const useWindowStore = create(immer(set => ({
    windows: WINDOW_CONFIG,
    nextZIndex: INITIAL_Z_INDEX + 1,


    openWindow: (windowKey, data = null) =>
        set(state => {
            const win = state.windows[windowKey];

            if (!win) return;

            win.isOpen = true;
            win.zIndex = state.nextZIndex;
            win.data = data ?? win.data;
            state.nextZIndex++;
        }),

    closeWindow: (windowKey) => set(state => {
        const win = state.windows[windowKey];

        if (!win) return;

        win.isOpen = false;
        win.zIndex = INITIAL_Z_INDEX;
        win.data = null;
    }),

    adjustWindow: (windowKey, type = "min") => set(state => {
        const win = state.windows[windowKey];

        if (!win) return;
        if (type === "min") {
            if (!win.isMaximized) {
                win.zIndex = INITIAL_Z_INDEX;
                // win.data = null;
                win.isFullMinimized = true;
                
            }
            win.isMaximized = false;
        } else {
            win.isMaximized = true;
        }
    }),

    focusWindow: (windowKey) => set(state => {
        const win = state.windows[windowKey];
        win.zIndex = state.nextZIndex++;
    }),

    restoreWindow: (windowKey) => set(state => {
        const win = state.windows[windowKey];

        if (!win) return;

        win.isFullMinimized = false;

    }),

    setLocationStatus: (windowKey, status) => set(state => {
        const win = state.windows[windowKey];

        if (!win) return;

        win.hasActiveLocation = status;
    }),
})));

export default useWindowStore;