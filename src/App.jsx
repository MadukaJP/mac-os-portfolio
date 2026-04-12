import React from "react";
import { Dock, MobileNavbar, Navbar, Seo, Welcome } from "./components";
import { Draggable } from "gsap/Draggable";
import gsap from "gsap";
import {
  Terminal,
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
      <Seo />
      <Navbar />
      <MobileNavbar />
      <Welcome />
      <Dock />
      <Home />

      <Terminal />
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
