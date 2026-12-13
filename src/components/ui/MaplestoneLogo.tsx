interface MaplestoneLogoProps {
  variant?: "dark" | "light" | "horizontal" | "symbol" | "vertical";
  className?: string;
  symbolColor?: string;
  descriptor?: string;
}

export default function MaplestoneLogo({
  variant = "horizontal",
  className = "",
  symbolColor = "#8E2A22", // Érable d'octobre
  descriptor = "REAL ESTATE INVESTMENT",
}: MaplestoneLogoProps) {
  // Faceted maple leaf at right angles
  const MapleLeafSymbol = ({ size = 32 }: { size?: number }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 inline-block"
      aria-label="Maplestone Maple Leaf Facet"
    >
      {/* Central main facet */}
      <polygon points="20,4 26,16 20,28 14,16" fill={symbolColor} opacity="1" />
      {/* Top right facet */}
      <polygon points="20,4 32,8 26,16" fill={symbolColor} opacity="0.85" />
      {/* Far right wing facet */}
      <polygon points="32,8 36,18 26,16" fill={symbolColor} opacity="0.95" />
      {/* Bottom right wing facet */}
      <polygon points="36,18 30,24 26,16" fill={symbolColor} opacity="0.75" />
      {/* Lower right base facet */}
      <polygon points="30,24 20,28 26,16" fill={symbolColor} opacity="0.9" />
      {/* Top left facet */}
      <polygon points="20,4 8,8 14,16" fill={symbolColor} opacity="0.85" />
      {/* Far left wing facet */}
      <polygon points="8,8 4,18 14,16" fill={symbolColor} opacity="0.95" />
      {/* Bottom left wing facet */}
      <polygon points="4,18 10,24 14,16" fill={symbolColor} opacity="0.75" />
      {/* Lower left base facet */}
      <polygon points="10,24 20,28 14,16" fill={symbolColor} opacity="0.9" />
      {/* Stem facet */}
      <polygon points="18,28 22,28 21,36 19,36" fill={symbolColor} opacity="1" />
    </svg>
  );

  if (variant === "symbol") {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <MapleLeafSymbol size={36} />
      </div>
    );
  }

  const textColor = variant === "dark" ? "text-[#030C10]" : "text-[#EAE5DB]";
  const subColor = variant === "dark" ? "text-[#5A4A3F]" : "text-[#C98B3B]";

  if (variant === "horizontal") {
    return (
      <div className={`inline-flex items-center gap-3.5 ${className}`}>
        <MapleLeafSymbol size={34} />
        <div className="flex flex-col justify-center">
          <span
            className={`font-["Cormorant_Garamond",serif] font-semibold text-lg leading-none tracking-[0.3em] uppercase ${textColor}`}
          >
            MAPLESTONE
          </span>
          <span
            className={`font-["Jost",sans-serif] font-medium text-[10px] tracking-[0.3em] uppercase mt-1 ${subColor}`}
          >
            {descriptor}
          </span>
        </div>
      </div>
    );
  }

  // Vertical centered stacked layout
  return (
    <div className={`inline-flex flex-col items-center text-center gap-2 ${className}`}>
      <MapleLeafSymbol size={42} />
      <div className="flex flex-col items-center">
        <span
          className={`font-["Cormorant_Garamond",serif] font-semibold text-xl leading-none tracking-[0.3em] uppercase ${textColor}`}
        >
          MAPLESTONE
        </span>
        <div className="w-8 h-[1px] bg-[#C98B3B] my-1.5 opacity-80" />
        <span
          className={`font-["Jost",sans-serif] font-medium text-[11px] tracking-[0.3em] uppercase ${subColor}`}
        >
          {descriptor}
        </span>
      </div>
    </div>
  );
}
