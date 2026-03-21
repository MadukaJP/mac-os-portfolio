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
} from "./mobile";

gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <main id="app">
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
    </main>
  );
};

export default App;
