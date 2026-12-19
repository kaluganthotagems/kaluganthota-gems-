import { cn } from "../lib/utils";
import type { DiagramKey } from "../lib/blogUtils";

interface DiagramPlateProps {
  diagramKey: DiagramKey;
  className?: string;
}

export function DiagramPlate({ diagramKey, className }: DiagramPlateProps) {
  if (diagramKey === "cushion") {
    return (
      <div className={cn("w-full aspect-[4/5] bg-[#0F172A] flex items-center justify-center p-6", className)}>
        <svg viewBox="0 0 320 400" className="w-full h-full" role="img" aria-label="Ceylon cushion sapphire facet diagram">
          <rect x="0" y="0" width="320" height="400" fill="#0F172A" />
          <g stroke="#60A5FA" strokeOpacity="0.65" strokeWidth="1" fill="none">
            <rect x="64" y="96" width="192" height="192" rx="48" stroke="#93C5FD" strokeWidth="1.25" />
            <polygon points="116,144 204,144 220,192 204,240 116,240 100,192" fill="#1D4ED8" fillOpacity="0.24" stroke="#BFDBFE" />
            <line x1="116" y1="144" x2="78" y2="112" />
            <line x1="204" y1="144" x2="242" y2="112" />
            <line x1="220" y1="192" x2="256" y2="192" />
            <line x1="204" y1="240" x2="242" y2="272" />
            <line x1="116" y1="240" x2="78" y2="272" />
            <line x1="100" y1="192" x2="64" y2="192" />
            <line x1="160" y1="144" x2="160" y2="96" />
            <line x1="160" y1="240" x2="160" y2="288" />
            <line x1="116" y1="144" x2="160" y2="96" />
            <line x1="204" y1="144" x2="160" y2="96" />
            <line x1="116" y1="240" x2="160" y2="288" />
            <line x1="204" y1="240" x2="160" y2="288" />
            <line x1="100" y1="192" x2="78" y2="112" />
            <line x1="100" y1="192" x2="78" y2="272" />
            <line x1="220" y1="192" x2="242" y2="112" />
            <line x1="220" y1="192" x2="242" y2="272" />
          </g>
          <text x="160" y="346" textAnchor="middle" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="0.08em">
            PLATE 01 · CEYLON CUSHION CUT
          </text>
          <text x="160" y="366" textAnchor="middle" fill="#64748B" fontFamily="JetBrains Mono, monospace" fontSize="8">
            CORUNDUM · TRIGONAL · RI 1.762–1.770
          </text>
        </svg>
      </div>
    );
  }

  if (diagramKey === "octahedron") {
    return (
      <div className={cn("w-full aspect-[4/3] bg-[#FFFFFF] flex items-center justify-center p-6 border border-ink/12", className)}>
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Natural spinel octahedral crystal study">
          <rect x="0" y="0" width="400" height="300" fill="#FFFFFF" />
          <g stroke="#1E293B" strokeWidth="1.2" fill="none">
            <polygon points="200,36 300,148 200,256 100,148" fill="#EFF6FF" fillOpacity="0.65" />
            <polygon points="200,36 244,158 100,148" fill="#DBEAFE" fillOpacity="0.45" />
            <line x1="200" y1="36" x2="244" y2="158" stroke="#1D4ED8" strokeWidth="1.25" />
            <line x1="244" y1="158" x2="200" y2="256" stroke="#1D4ED8" strokeWidth="1.25" />
            <line x1="100" y1="148" x2="244" y2="158" stroke="#1D4ED8" strokeWidth="1.25" />
            <line x1="300" y1="148" x2="244" y2="158" stroke="#1D4ED8" strokeWidth="1" />
            <line x1="100" y1="148" x2="300" y2="148" stroke="#94A3B8" strokeDasharray="4 4" strokeWidth="1" />
          </g>
          <text x="200" y="282" textAnchor="middle" fill="#475569" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="0.08em">
            PLATE 02 · SPINEL OCTAHEDRON HABIT
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className={cn("w-full aspect-[4/5] bg-[#EEF2F6] flex items-center justify-center p-6", className)}>
      <svg viewBox="0 0 320 400" className="w-full h-full" role="img" aria-label="Mixed oval cut sapphire pavilion proportion study">
        <rect x="0" y="0" width="320" height="400" fill="#EEF2F6" />
        <g stroke="#1E3A8A" strokeOpacity="0.7" strokeWidth="1" fill="none">
          <ellipse cx="160" cy="186" rx="92" ry="122" stroke="#111827" strokeWidth="1.4" fill="#FFFFFF" fillOpacity="0.6" />
          <ellipse cx="160" cy="186" rx="54" ry="74" stroke="#1D4ED8" strokeWidth="1.1" fill="#DBEAFE" fillOpacity="0.4" />
          <line x1="160" y1="64" x2="160" y2="112" />
          <line x1="160" y1="260" x2="160" y2="308" />
          <line x1="68" y1="186" x2="106" y2="186" />
          <line x1="214" y1="186" x2="252" y2="186" />
          <line x1="94" y1="102" x2="122" y2="132" />
          <line x1="226" y1="102" x2="198" y2="132" />
          <line x1="94" y1="270" x2="122" y2="240" />
          <line x1="226" y1="270" x2="198" y2="240" />
          <polygon points="160,112 198,132 214,186 198,240 160,260 122,240 106,186 122,132" stroke="#1D4ED8" />
        </g>
        <text x="160" y="352" textAnchor="middle" fill="#1E293B" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="0.08em">
          PLATE 03 · MIXED OVAL PROPORTION
        </text>
        <text x="160" y="370" textAnchor="middle" fill="#64748B" fontFamily="JetBrains Mono, monospace" fontSize="8">
          DEPTH 64% · TABLE 58% · LIGHT RETURN
        </text>
      </svg>
    </div>
  );
}
