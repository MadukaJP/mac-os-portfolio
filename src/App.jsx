import React from "react";
import { Dock, MobileNavbar, Navbar, Welcome } from "./components";
import { Draggable } from "gsap/Draggable";
import gsap from "gsap";
import {
  Terminal,
  Safari,
  Resume,
  Finder,
  Text,
  Image,
  Contact,
  Home,
} from "./windows";
import {
  MobileFinder,
  MobileHome,
  MobileResume,
  MobileTerminal,
  MobileContact,
  MobileText,
  MobileImage,
} from "./mobile";
import useThemeStore from "./store/theme";

gsap.registerPlugin(Draggable);

const App = () => {
  const { theme } = useThemeStore();
  return (
    <main id="app" className={theme}>
      <Navbar />
      <MobileNavbar />
      <Welcome />
      <Dock />
      <Home />

      <Terminal />
      <Safari />
      <Resume />
      <Finder />
      <Text />
      <Image />
      <Contact />
      
      <MobileHome />
      <MobileFinder />
      <MobileResume />
      <MobileTerminal />
      <MobileContact />
      <MobileText />
      <MobileImage />
    </main>
  );
};

export default App;
