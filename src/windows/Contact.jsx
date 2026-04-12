import React from "react";
import { WindowHeader } from "../components";
import WindowWrapper from "../hoc/WindowWrapper";
import { socials } from "../constants";
import { optimizeCloudinaryImage } from "@/mobile/optimizeCloudinaryLink";

const Contact = () => {
  return (
    <>
      <WindowHeader target="contact">
        <h2>Contact Me</h2>
      </WindowHeader>

      <div className="p-5 space-y-5">
        <img
          src={`${optimizeCloudinaryImage("https://res.cloudinary.com/dywgweuum/image/upload/v1775951757/IMG_5495_aoqpxw.jpg")}`}
          alt="Johnpeter"
          className="size-20 rounded-full object-cover"
        />

        <h3>Let's Connect</h3>
        <p>Got an interesting project? I'd love to hear about it!</p>

        <ul>
          {" "}
          {socials.map(({ id, text, icon, bg, link }) => (
            <li key={id} style={{ background: bg }}>
              {" "}
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                title={text}
              >
                <img src={icon} alt={text} className="size-5" />

                <p> {text}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

const ContactWindow = WindowWrapper(Contact, "contact");

export default ContactWindow;
