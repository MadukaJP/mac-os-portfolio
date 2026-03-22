import React from "react";
import { FileText } from "lucide-react";
import MobileWrapper from "../hoc/MobileWrapper";
import MobileWindowHeader from "../components/MobileWindowHeader";
import useWindowStore from "../store/window";

const ID = "txtfile";

const Text = () => {
  const textFile = useWindowStore((state) => state.windows.txtfile.data);

  const lines = Array.isArray(textFile?.description)
    ? textFile.description
    : Array.isArray(textFile?.content)
      ? textFile.content
      : [textFile?.description || textFile?.content || textFile?.text].filter(
          Boolean,
        );

  return (
    <>
      <MobileWindowHeader id={ID} title={textFile?.name || "Text File"} />

      <article className="px-5 pb-8 text-black dark:text-white">
        {textFile?.subtitle && (
          <p className="mb-3 text-xs uppercase tracking-[0.22em] text-gray-500 dark:text-gray-400">
            {textFile.subtitle}
          </p>
        )}

        {textFile?.image && (
          <img
            src={textFile.image}
            alt={textFile.name || "Text preview"}
            className="mb-5 h-auto max-h-72 w-full rounded-3xl object-cover shadow-sm"
          />
        )}

        {lines.length ? (
          <div className="space-y-3 mt-5 text-base dark:text-white">
            {lines.map((line, index) => (
              <p
                key={`${textFile?.id || textFile?.name || "txt"}-${index}`}
                className=" px-4 py-1  leading-7 backdrop-blur "
              >
                {line}
              </p>
            ))}
          </div>
        ) : (
          <div className="flex min-h-48 items-center justify-center gap-2 rounded-3xl bg-white/80 px-5 text-sm text-gray-500 shadow-sm backdrop-blur dark:bg-dark-300 dark:text-slate-300">
            <FileText size={18} />
            <p>No text content available for this file.</p>
          </div>
        )}
      </article>
    </>
  );
};


const MobileText = MobileWrapper(Text, `mobile-${ID}`, ID);

export default MobileText;
