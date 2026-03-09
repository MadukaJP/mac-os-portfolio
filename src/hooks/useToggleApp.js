import useWindowStore from "../store/window"


export const useToggleApp = () => {
    const {openWindow, restoreWindow, windows} = useWindowStore()

    const toggleApp = (id, data = null) => {

        const window = windows[id];

        if (! window) {
            console.log("window not found");
            return;
        }

        if (window.isFullMinimized ) {
            restoreWindow(id);
        } else {
            openWindow(id, data);
        }
    }

    return toggleApp
}
