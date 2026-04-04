import React from "react";
import "./Dock.css";

const Dock = ({ children, direction = "middle" }: { children: React.ReactNode; direction?: "middle" }) => {
  return (
    <div className={`magic-dock ${direction}`}>
      <div className="dock-items">
        {children}
      </div>
    </div>
  );
};

export const DockIcon = ({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) => {
  return (
    <div className="dock-icon" onClick={onClick}>
      {children}
    </div>
  );
};

export default Dock;
