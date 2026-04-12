import React from "react";
import MobileWrapper from "../hoc/MobileWrapper";
import MobileWindowHeader from "../components/MobileWindowHeader";
import { socials } from "../constants";
import { optimizeCloudinaryImage } from "./optimizeCloudinaryLink";

const ID = "contact";

const Conatct = () => {
  const locationName = "Contact";

  return (
    <>
      <MobileWindowHeader id={ID} title={locationName} />
      <div className="content">
        <img
          alt="Johnpeter"
          className="size-20 rounded-full"
          src={`${optimizeCloudinaryImage("https://res.cloudinary.com/dywgweuum/image/upload/v1775951757/IMG_5495_aoqpxw.jpg")}`}
        />
        <h3>Let's Connect</h3>
        <p>Got an idea? A bug to squash? Or just wanna talk tech? I'm in.</p>
        <ul>
          {socials.map(({ id, text, icon, bg, link }) => (
            <li key={id} style={{ background: bg }}>
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                title={text}
              >
                <img src={icon} alt={text} className="size-5" />

                <p>{text}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

const MobileContact = MobileWrapper(Conatct, `mobile-${ID}`, ID);

export default MobileContact;
