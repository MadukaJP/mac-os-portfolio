import React from "react";
import { useToggleApp } from "../hooks/useToggleApp";

const images = [
  { id: "resume", alt: "pages", src: "/images/pages.png" },
  { id: "terminal", alt: "terminal", src: "/images/terminal.png" },
];

const MobileHome = () => {
  const { toggleApp } = useToggleApp();

  return (
    <section id="mobile-home">
      <ul>
        {images.map((img) => (
          <li key={img.alt} onClick={() => toggleApp(img.id)}>
            <img alt={img.alt} src={img.src} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default MobileHome;
