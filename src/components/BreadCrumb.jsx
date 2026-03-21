import { ChevronRight } from "lucide-react";
import React from "react";

const BreadCrumb = ({ history, root, handleClick }) => {
  return (
    <div className="breadcrumb">
      <button className="text-blue-500 text-sm" onClick={() => handleClick(root, true)}>{root}</button>
      {history.map((item, index) => (
        <span className="flex items-center" key={index} onClick={() => handleClick(item)}>
          <ChevronRight className="size-4 text-gray-400 mx-1" />
          <button className="text-blue-500 text-sm line-clamp-1 text-left">
            {item.name}
          </button>
        </span>
      ))}
    </div>
  );
};

export default BreadCrumb;
