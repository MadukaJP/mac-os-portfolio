import useWindowStore from "../store/window"


export const useToggleApp = () => {
    const {openWindow, restoreWindow, windows, closeWindow} = useWindowStore()

    const toggleApp = (id, data = null) => {

        const window = windows[id];

        if (!window) {
            console.log("window not found");
            return;
        }

        if (window.isFullMinimized ) {
            restoreWindow(id);
        } else if (window.isOpen) {
            closeWindow(id);
        } else {
            openWindow(id, data);
        }
    }

    const toggleApp2 = (id, data = null) => {
        const window = windows[id];
        if (!window) {
          console.log("window not found");
          return;
        }
    
        if (window.isFullMinimized) {
          restoreWindow(id);
          if (data) {
            openWindow(id, data);
          }
          return;
        }
    
        openWindow(id, data);
      };
    

    return { toggleApp, toggleApp2 };
}
