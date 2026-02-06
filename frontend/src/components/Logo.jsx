import React from "react";

const Logo = ({ width = 50, height = 50, color = "#89CFF0" }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "block", margin: "0 auto" }} // Centré par défaut
    >
      {/* Un avion de ligne plus réaliste et dynamique */}
      <path d="M2 12h20" />
      <path d="M13 2L22 12L13 22" />
      <path d="M2 12L13 2" />
      <path d="M2 12L13 22" />
      <circle cx="12" cy="12" r="10" strokeOpacity="0.2" />
    </svg>
  );
};

export default Logo;
