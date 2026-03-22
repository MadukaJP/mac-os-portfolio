import dayjs from "dayjs";
import { navIcons, navLinks } from "../constants";
import { useEffect, useRef } from "react";
import { useToggleApp } from "../hooks/useToggleApp";
import { locations } from "../constants";
import useLocationStore from "../store/location";
import useWindowStore from "../store/window";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Laptop, Moon, Sun } from "lucide-react";
import useThemeStore from "@/store/theme";

const Navbar = () => {
  const timeRef = useRef(dayjs().format("ddd, MMM D h:mm A"));
  const toggleApp = useToggleApp();
  const { setActiveLocation, resetLocationHistory } = useLocationStore();
  const { setLocationStatus, windows } = useWindowStore();
  const { userTheme, getResolvedTheme, setTheme } = useThemeStore();
  const theme = getResolvedTheme();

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
                  <li key={id}>
                    <DropdownMenu>
                      <DropdownMenuTrigger className="mt-1.5 outline-none">
                        <img
                          src={img}
                          className="icon cursor-pointer!"
                          alt={`icon-${id}`}
                        />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="center"
                        className={`${theme} z-10000 outline-none rounded-md border border-accent p-1 shadow-md w-fit`}
                      >
                        <DropdownMenuItem
                          className={`system-dropdown-item ${userTheme === "light" ? "bg-accent" : ""}`}
                          onClick={() => setTheme("light")}
                        >
                          <Sun
                            className={
                              theme === "light" ? "fill-[#ffc030]" : ""
                            }
                          />
                          Light
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className={`system-dropdown-item ${userTheme === "dark" ? "bg-accent" : ""}`}
                          onClick={() => setTheme("dark")}
                        >
                          <Moon
                            className={theme === "dark" ? "fill-[#ff6157]" : ""}
                          />
                          Dark
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className={`system-dropdown-item ${userTheme === "system" ? "bg-accent" : ""}`}
                          onClick={() => setTheme("system")}
                        >
                          <Laptop className="" />
                          System
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
