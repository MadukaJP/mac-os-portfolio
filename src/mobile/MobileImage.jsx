import React from "react";
import { ImageOff } from "lucide-react";
import MobileWrapper from "../hoc/MobileWrapper";
import MobileWindowHeader from "../components/MobileWindowHeader";
import useWindowStore from "../store/window";

const ID = "imgfile";

const Image = () => {
  const imageFile = useWindowStore((state) => state.windows.imgfile.data);
  const previewSrc = imageFile?.imageUrl || imageFile?.image || imageFile?.src;

  return (
    <>
      <MobileWindowHeader id={ID} title={imageFile?.name || "Image File"} />

      <div className="px-0 pb-8">
        <div className="flex min-h-[60vh] items-center justify-center overflow-hidden px-0 p-3">
          {previewSrc ? (
            <img
              src={previewSrc}
              alt={imageFile?.name || "Image preview"}
              className="max-h-[58vh] w-full  object-contain"
            />
          ) : (
            <div className="flex flex-col items-center gap-3 px-6 py-10 text-center text-sm text-gray-500 dark:text-slate-300">
              <ImageOff size={22} />
              <p>No image preview available.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

const MobileImage = MobileWrapper(Image, `mobile-${ID}`, ID);

export default MobileImage;
