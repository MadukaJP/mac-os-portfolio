import dayjs from "dayjs";
import { navIcons, navLinks } from "../constants";
import { useEffect, useRef } from "react";
import { useToggleApp } from "../hooks/useToggleApp";
import { locations } from "../constants";
import useLocationStore from "../store/location";
import useWindowStore from "../store/window";
import ThemeControl from "./ThemeControl";

const Navbar = () => {
  const timeRef = useRef(dayjs().format("ddd, MMM D h:mm A"));
  const { toggleApp } = useToggleApp();
  const { setActiveLocation, resetLocationHistory } = useLocationStore();
  const { setLocationStatus, windows } = useWindowStore();


  useEffect(() => {
    const intervalId = setInterval(() => {
      timeRef.current.textContent = dayjs().format("ddd, MMM D h:mm A");
    }, 1000);

    return () => clearInterval(intervalId); // cleanup
  }, []);

  const handleToggle = (id) => {
    const win = windows[id];

    if (win.isOpen && !win.isMaximized && !win.isFullMinimized) {
      return;
    }

    if (win.isMaximized) {
      toggleApp(id);
      return;
    }

    if (id === "finder") {
      setLocationStatus(id, false);
      setActiveLocation(locations.work);
      resetLocationHistory();
    }

    toggleApp(id);
  };

  return (
    <nav>
      <div>
        <img className="" src="/images/logo.svg" alt="logo" />
        <p className="font-bold">JohnPeter's Portfolio</p>

        <ul>
          {navLinks.map(({ id, name, type }) => (
            <li key={id} onClick={() => handleToggle(type)}>
              <p>{name}</p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div>
          <ul>
            {navIcons.map(({ id, img }, idx) => {
              const isLast = idx === navIcons.length - 1;
              if (isLast) {
                // Custom HTML structure for the last item
                return (
                  <li key={id} className="mt-1.5">
                    <ThemeControl />
                  </li>
                );
              }
              return (
                <li key={id}>
                  <img src={img} className="icon" alt={`icon-${id}`} />
                </li>
              );
            })}
          </ul>
        </div>

        <time ref={timeRef}></time>
      </div>
    </nav>
  );
};

export default Navbar;
