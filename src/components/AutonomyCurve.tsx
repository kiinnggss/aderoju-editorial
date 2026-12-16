import { useState } from "react";

type ScenarioId = "clear" | "harmattan" | "night-ac";

interface ScenarioData {
  label: string;
  subtitle: string;
  peakPvKw: string;
  minSoc: string;
  gridImport: string;
  solar: number[];
  load: number[];
  soc: number[];
}

const SCENARIOS: Record<ScenarioId, ScenarioData> = {
  clear: {
    label: "Clear day duplex",
    subtitle: "6.6 kWp array · 15.36 kWh LiFePO4 · Normal residential load + 1 AC",
    peakPvKw: "5.8 kW",
    minSoc: "54%",
    gridImport: "0.0 kWh",
    solar: [0, 0, 0, 0.3, 2.4, 4.9, 5.8, 5.3, 3.6, 1.1, 0, 0, 0],
    load: [1.1, 0.9, 0.8, 1.0, 1.5, 1.8, 2.1, 1.9, 2.2, 2.6, 2.1, 1.5, 1.1],
    soc: [72, 65, 59, 54, 60, 78, 96, 100, 100, 92, 81, 74, 70],
  },
  harmattan: {
    label: "Hazy Harmattan",
    subtitle: "6.6 kWp array at 62% irradiance · 15.36 kWh LiFePO4 · Smart load hold",
    peakPvKw: "3.6 kW",
    minSoc: "34%",
    gridImport: "1.4 kWh",
    solar: [0, 0, 0, 0.1, 1.4, 2.9, 3.6, 3.2, 2.1, 0.5, 0, 0, 0],
    load: [1.0, 0.8, 0.8, 1.1, 1.4, 1.7, 1.8, 1.7, 2.0, 2.2, 1.8, 1.3, 1.0],
    soc: [58, 50, 42, 34, 35, 48, 66, 80, 82, 70, 58, 50, 44],
  },
  "night-ac": {
    label: "2x Inverter AC night",
    subtitle: "Heavy overnight cooling (2.8 kW) · Automatic morning solar recovery",
    peakPvKw: "6.0 kW",
    minSoc: "22%",
    gridImport: "0.0 kWh",
    solar: [0, 0, 0, 0.4, 2.7, 5.2, 6.0, 5.5, 3.8, 1.2, 0, 0, 0],
    load: [2.6, 2.4, 2.2, 1.5, 1.4, 1.6, 1.9, 1.8, 2.4, 2.9, 2.8, 2.7, 2.5],
    soc: [68, 51, 36, 22, 30, 54, 82, 98, 100, 88, 72, 56, 42],
  },
};

const HOURS = ["00", "02", "04", "06", "08", "10", "12", "14", "16", "18", "20", "22", "24"];

function buildPolyline(
  values: number[],
  maxVal: number,
  width: number,
  height: number,
  padX: number,
  padY: number
): string {
  const usableW = width - padX * 2;
  const usableH = height - padY * 2;
  return values
    .map((v, idx) => {
      const x = padX + (idx / (values.length - 1)) * usableW;
      const y = padY + usableH - (v / maxVal) * usableH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

function buildArea(
  values: number[],
  maxVal: number,
  width: number,
  height: number,
  padX: number,
  padY: number
): string {
  const line = buildPolyline(values, maxVal, width, height, padX, padY);
  const bottomY = (height - padY).toFixed(1);
  const rightX = (width - padX).toFixed(1);
  const leftX = padX.toFixed(1);
  return `M ${leftX},${bottomY} L ${line.replace(/ /g, " L ")} L ${rightX},${bottomY} Z`;
}

export function AutonomyCurve() {
  const [scenario, setScenario] = useState<ScenarioId>("clear");
  const data = SCENARIOS[scenario];

  const W = 720;
  const H = 250;
  const padX = 36;
  const padY = 24;

  const pvArea = buildArea(data.solar, 6.5, W, H, padX, padY);
  const pvLine = buildPolyline(data.solar, 6.5, W, H, padX, padY);
  const loadLine = buildPolyline(data.load, 6.5, W, H, padX, padY);
  const socLine = buildPolyline(data.soc, 100, W, H, padX, padY);

  return (
    <div className="border border-[#D5CEC0] bg-[#FAF7F0]">
      <div className="border-b border-[#D5CEC0] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[#4A4741] tabular-data">{data.subtitle}</p>

        <div className="flex flex-wrap gap-2">
          {(Object.keys(SCENARIOS) as ScenarioId[]).map((key) => {
            const active = scenario === key;
            return (
              <button
                key={key}
                type="button"
                data-label={SCENARIOS[key].label}
                onClick={() => setScenario(key)}
                className={`nav-stable trim-label px-3 py-1.5 text-xs border transition-colors duration-150 cursor-pointer ${
                  active
                    ? "border-[#141413] bg-[#141413] text-[#F3EEE3] font-semibold"
                    : "border-[#D5CEC0] bg-transparent text-[#4A4741] font-medium hover:border-[#141413]"
                }`}
              >
                {SCENARIOS[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto overflow-visible">
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const y = padY + (1 - t) * (H - padY * 2);
            return (
              <g key={t}>
                <line
                  x1={padX}
                  y1={y}
                  x2={W - padX}
                  y2={y}
                  stroke="#E5DFD2"
                  strokeWidth="1"
                />
                <text
                  x={padX - 8}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-[#6E6A61] font-mono text-[9px] tabular-data"
                >
                  {Math.round(t * 100)}%
                </text>
              </g>
            );
          })}

          <path d={pvArea} fill="rgba(198, 69, 23, 0.14)" />
          <polyline
            points={pvLine}
            fill="none"
            stroke="#C64517"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          <polyline
            points={loadLine}
            fill="none"
            stroke="#141413"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            strokeLinejoin="round"
          />

          <polyline
            points={socLine}
            fill="none"
            stroke="#146C43"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {HOURS.map((h, idx) => {
            const x = padX + (idx / (HOURS.length - 1)) * (W - padX * 2);
            return (
              <text
                key={h}
                x={x}
                y={H - 5}
                textAnchor="middle"
                className="fill-[#6E6A61] font-mono text-[9px] tabular-data"
              >
                {h}:00
              </text>
            );
          })}
        </svg>

        <div className="mt-5 pt-4 border-t border-[#E5DFD2] flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-5 text-xs text-[#4A4741]">
            <span className="inline-flex items-center gap-2">
              <span className="h-0.5 w-4 bg-[#C64517]" />
              <abbr title="Photovoltaic">PV</abbr> generation (kW)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-0.5 w-4 bg-[#146C43]" />
              LiFePO4 <abbr title="State of Charge">SoC</abbr> (%)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-0.5 w-4 border-t border-dashed border-[#141413]" />
              Building load (kW)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-xs tabular-data">
            <span>
              <span className="text-[#6E6A61]">Peak PV:</span>{" "}
              <strong className="text-[#141413]">{data.peakPvKw}</strong>
            </span>
            <span>
              <span className="text-[#6E6A61]">Min SoC:</span>{" "}
              <strong className="text-[#146C43]">{data.minSoc}</strong>
            </span>
            <span>
              <span className="text-[#6E6A61]">Grid draw:</span>{" "}
              <strong className="text-[#141413]">{data.gridImport}</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
