import React from "react";

const Button = ({ title, rightIcon, id, leftIcon, containerClass }) => {
  return (
    <button
      id={id}
      className={`group relative z-10 w-fit cursor-pointer overflow-hidden rounded-full bg-vilet-50 px-7 py-3 text-black 
       ${containerClass}`}
    >
      {leftIcon}
      <span className="uppercase relative inline-flex overflow-hidden font-general text-lg">
        <div>{title}</div>
      </span>
      {rightIcon}
    </button>
  );
};

export default Button;
