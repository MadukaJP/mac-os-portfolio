import React, { useRef, useEffect } from "react";
import useWindowStore from "../store/window";

const MobileWrapper = (Component, id, windowKey) => {
  const Wrapped = (props) => {
    const { windows, } = useWindowStore();
    const { isOpen, zIndex, isFullMinimized } = windows[windowKey];
    const ref = useRef(null);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;

      let displayClass;

      displayClass = (isOpen && !isFullMinimized) ? "block" : "none";
      
      el.style.display = displayClass;
    }, [isOpen, isFullMinimized]);


    return (
      <section
        id={id}
        ref={ref}
        style={{ zIndex }}
      >
        <Component {...props} />
      </section>
    );
  };
  Wrapped.displayName = `MobileWrapper(${
    Component.displayName || Component.name || "Component"
  })`;

  return Wrapped;
};

export default MobileWrapper;
