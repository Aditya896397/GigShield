import React from "react";
import { ArrowRight } from "lucide-react";
import "./InteractiveHoverButton.css";

const InteractiveHoverButton = ({
  children,
  className = "",
  style = {},
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  [key: string]: any;
}) => {
  return (
    <button
      className={`interactive-hover-btn group ${className}`}
      style={style}
      {...props}
    >
      <div className="btn-content">
        <div className="btn-dot"></div>
        <span className="btn-text">{children}</span>
      </div>
      <div className="btn-overlay">
        <span>{children}</span>
        <ArrowRight size={18} />
      </div>
    </button>
  );
};

export default InteractiveHoverButton;
