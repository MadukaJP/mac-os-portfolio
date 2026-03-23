import React from "react";
import MobileWrapper from "../hoc/MobileWrapper";
import MobileWindowHeader from "../components/MobileWindowHeader";
import { techStack } from "../constants";
import { Check, ChevronRight, Flag } from "lucide-react";

const ID = "terminal";

const Terminal = () => {
  const locationName = "Terminal";
  const stackCount = techStack.length;

  return (
    <>
      <MobileWindowHeader
        id={ID}
        title={locationName} />
      <div className="techstack">
        <p>
          <span className="font-bold">@Johnpeter %</span> show tech stack
        </p>
        <ul className="content">
          {techStack.map(({ category, items }) => (
            <li className="flex flex-col">
              <div className="flex flex-row">
                <ChevronRight className="size-4" />
                <h3>{category}</h3>
              </div>
              <ul>
                {items.map((item, i) => (
                  <li key={i}>
                    {item}
                    {i < item.length - 1 ? "," : ""}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="footnote">
          <p>
          <Check size={20} />
            {stackCount} of {stackCount} stacks loaded successfully (100%)
          </p>
          <p className="text-black dark:text-white">
           <Flag size={15} fill="black" />
            Render time: 6ms
          </p>
        </div>
      </div>
    </>
  );
};

const MobileTerminal = MobileWrapper(Terminal, `mobile-${ID}`, ID);

export default MobileTerminal;
