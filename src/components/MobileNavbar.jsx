import React from "react";
import { useEffect, useRef } from "react";
import dayjs from "dayjs";
import { Battery, Wifi } from "lucide-react";
import ThemeControl from "./ThemeControl";

const MobileNavbar = () => {
  const timeRef = useRef(dayjs().format("h:mm A"));

  useEffect(() => {
    const intervalId = setInterval(() => {
      timeRef.current.textContent = dayjs().format("h:mm A");
    }, 1000);

    return () => clearInterval(intervalId); // cleanup
  }, []);

  return (
    <section
      id="mobile-navbar"
      className="flex justify-between backdrop-blur-sm items-center py-3 px-5 gap-5 sm:hidden relative z-10000"
    >
      <time ref={timeRef}>12:12 AM</time>
      <div className="bg-black flex-1 rounded-full px-2 py-5"></div>
      <ul className="flex items-center gap-2">
        {/* <li>
          <Wifi className="icon size-6.5" />
        </li> */}
        <li className="flex items-center">
            <ThemeControl />
        </li>
        <li>
          <Battery className="icon size-6.5 fill-[#1AFA64]" />
        </li>
      </ul>
    </section>
  );
};

export default MobileNavbar;
