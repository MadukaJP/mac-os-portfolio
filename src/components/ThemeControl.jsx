import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import useThemeStore from "@/store/theme";
import { Laptop, Moon, Sun } from "lucide-react";

const ThemeControl = () => {
  const { userTheme, getResolvedTheme, setTheme } = useThemeStore();
  const theme = getResolvedTheme();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="outline-none">
        <img
          src="/icons/mode.svg"
          className="icon cursor-pointer! dark:invert"
          alt={`icon-mode`}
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
          <Sun className={theme === "light" ? "fill-[#ffc030]" : ""} />
          Light
        </DropdownMenuItem>
        <DropdownMenuItem
          className={`system-dropdown-item ${userTheme === "dark" ? "bg-accent" : ""}`}
          onClick={() => setTheme("dark")}
        >
          <Moon className={theme === "dark" ? "fill-[#ff6157]" : ""} />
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
  );
};

export default ThemeControl;
