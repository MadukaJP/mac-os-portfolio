import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const FONT_WEIGHTS = {
  title: {
    min: 400,
    max: 900,
    default: 400
  },
  subtitle: {
    min: 100,
    max: 400,
    default: 100
  }
}

const renderText = (text, className, baseWeight = 400) => {
  return [...text].map((char, index) => (
    <span key={index} className={className}
      style={{
        fontVariationSettings: `'wght' ${baseWeight}`
      }}
    >{char === " " ? "\u00A0" : char}
    </span>
  ))
}

const setupTextHover = (container, type) => {
  if (!container) return () => {};

  const letters = container.querySelectorAll("span");
  const { min, max, default: baseWeight } = FONT_WEIGHTS[type];

  const animateLetter = (letter, weight, duration = 0.25) => {
    return gsap.to(letter, {
      fontVariationSettings: `"wght" ${weight}`,
      duration,
      ease: "power2.out"
    })
  }

  const handleMouseMove = (e) => {
    const { clientX } = e;
    const { left } = container.getBoundingClientRect();
    const mouseX = clientX - left;

    letters.forEach((letter) => {
      const { left: letterLeft, width } = letter.getBoundingClientRect();
      const distance = Math.abs(mouseX - (letterLeft - left + width / 2));
      const intensity = Math.exp(-(distance ** 2) / 20000);


      animateLetter(letter, (min + (max - min) * intensity))
    })
  }

  const handleMouseLeave = () => {
    letters.forEach((letter) => {
      animateLetter(letter, baseWeight, 0.3)
    })
  }

  container.addEventListener("mousemove", handleMouseMove)
  container.addEventListener("mouseleave", handleMouseLeave)

  return () => {
    container.removeEventListener("mousemove", handleMouseMove)
    container.removeEventListener("mouseleave", handleMouseLeave)
  }
}


const Welcome = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const mobileSubtitleRef = useRef(null);

  useGSAP(() => {
    const titleCleanup = setupTextHover(titleRef.current, "title");
    const subtitleCleanup = setupTextHover(subtitleRef.current, "subtitle");
    const mobileSubtitleCleanup = setupTextHover(mobileSubtitleRef.current, "subtitle");

    return () => {
      titleCleanup();
      subtitleCleanup();
      mobileSubtitleCleanup();
    }
  }, [])
 
  return (
    <section id="welcome">
      <p ref={subtitleRef} className="max-lg:hidden">{renderText("Hey, I'm JohnPeter! Welcome to my", "text-3xl font-georama", 100)}</p>
      <p ref={mobileSubtitleRef} className="lg:hidden">{renderText("Hey, I'm JP! Welcome to my", "text-2xl font-georama", 100)}</p>
      <h1 ref={titleRef} className="mt-7"
      >
        {renderText("Portfolio", "text-9xl max-sm:text-7xl italic font-georama")}
      </h1>


    </section>
  )
}

export default Welcome