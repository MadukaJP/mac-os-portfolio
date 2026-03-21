import React from "react";
import { locations } from "../constants";
import clsx from "clsx";
import { useGSAP } from "@gsap/react";
import Draggable from "gsap/Draggable";
import useWindowStore from "../store/window";
import useLocationStore from "../store/location";

const projects = locations.work.children ?? [];

const Home = () => {
  const { setActiveLocation, setLocationHistory } = useLocationStore();
  const { openWindow, setLocationStatus } = useWindowStore();

  useGSAP(() => {
    Draggable.create(".folder");
  }, []);

  const handleOpenProjectFinder = (project) => {
    setActiveLocation(project);
    openWindow("finder");
    setLocationStatus("finder", true);
    setLocationHistory([locations.work, project]);
  };

  return (
    <section id="home">
      <ul>
        {" "}
        {projects.map((project) => (
          <li
            key={project.id}
            onClick={() => handleOpenProjectFinder(project)}
            className={clsx("group folder", project.windowPosition)}
          >
            <img src="/images/folder.png" alt={project.name} />
            <p> {project.name}</p>
          </li>
        ))}{" "}
      </ul>
    </section>
  );
};

export default Home;
