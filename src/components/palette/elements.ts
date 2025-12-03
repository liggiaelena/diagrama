import type { PaletteShape } from "./types";

export const DEFAULT_SHAPES: PaletteShape[] = [
  {
    id: "rectangle",
    label: "Retângulo",
    icon: "▭",
    defaultAttrs: {
      width: 140,
      height: 60,
      fill: "#4f46e5",
      stroke: "#111827",
    },
  },
  {
    id: "circle",
    label: "Círculo",
    icon: "●",
    defaultAttrs: {
      width: 80,
      height: 80,
      fill: "#10b981",
      stroke: "#064e3b",
    },
  },
  {
    id: "diamond",
    label: "Diamante",
    icon: "◆",
    defaultAttrs: {
      width: 100,
      height: 100,
      fill: "#f59e0b",
      stroke: "#92400e",
    },
  },
//   {
//     id: "link",
//     label: "Seta",
//     icon: "→",
//     defaultAttrs: {
//       width: 0,
//       height: 0,
//       fill: "none",
//       stroke: "#111827",
//     },
//   },
];