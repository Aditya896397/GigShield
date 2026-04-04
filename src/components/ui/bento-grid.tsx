import { ReactNode } from "react";

export const BentoGrid = ({ children, className }: { children: ReactNode; className?: string }) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "24px",
      }}
      className={className}
    >
      {children}
    </div>
  );
};

export const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  children
}: {
  name: string;
  className?: string;
  background?: ReactNode;
  Icon: any;
  description: string;
  href?: string;
  cta?: string;
  children?: ReactNode;
}) => {
  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: "16px",
        padding: "24px",
        border: "1px solid #EEEEEE",
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        overflow: "hidden",
        ...((className?.includes("col-span-2")) && { gridColumn: "span 2" })
      }}
    >
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
          <div style={{ padding: "8px", borderRadius: "8px", background: "#f5f6fa", color: "#1A1A2E" }}>
            <Icon size={18} />
          </div>
          <span style={{ fontSize: "12px", color: "#6B7280", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 800 }}>
            {name}
          </span>
        </div>
        <p style={{ fontSize: "14px", color: "#1A1A2E", fontWeight: 600, marginBottom: "8px" }}>{description}</p>
        {children}
      </div>
    </div>
  );
};
