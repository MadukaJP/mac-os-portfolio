import { ChevronLeft } from "lucide-react";
import React from "react";
import { useToggleApp } from "../hooks/useToggleApp";

const MobileWindowHeader = ({ id, title, onGoBack}) => {
  const { toggleApp } = useToggleApp();
  const handleGoBack = onGoBack ? onGoBack : () => toggleApp(id);

  return (
    <div
      id="mobile-window-header"
      className="dark:text-white flex justify-between items-center gap-5 px-3 pb-3 relative z-10"
    >
      <button onClick={handleGoBack} className="flex-1 flex items-center gap-2 cursor-pointer">
        <ChevronLeft className="icon size-6" />
        <p className="text-sm text-blue-500">Go Back</p>
      </button>
      <p className="flex-[1.5] text-lg font-georama line-clamp-1">
        {title}
      </p>
    </div>
  );
};

export default MobileWindowHeader;
