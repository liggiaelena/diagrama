import { dia, shapes } from "@joint/core";
import type { PaletteShape } from "../components/palette/types";

export type ShapeCreationParams = {
  shapeType: PaletteShape["id"];
  position: { x: number; y: number };
  defaultAttrs: {
    width: number;
    height: number;
    fill: string;
    stroke: string;
  };
};

const ports = {
    groups: {
      "left-ports": {
        position: "left",
        attrs: {
          circle: { r: 6, fill: "#4f46e5", stroke: "#111827", "stroke-width": 1, magnet: true},
        },
      },
      "right-ports": {
        position: "right",
        attrs: {
          circle: { r: 6, fill: "#4f46e5", stroke: "#111827", "stroke-width": 2, magnet: false },
        },
      },
    },
    items: [
      { group: "left-ports" },
      { group: "right-ports" },
    ],
  };

export const createShapeFactory = (params: ShapeCreationParams): dia.Cell => {
  const { shapeType, position, defaultAttrs } = params;

  const baseAttrs = {
    body: {
      fill: defaultAttrs.fill,
      stroke: defaultAttrs.stroke,
      strokeWidth: 2,
    },
    label: {
      text: "Novo",
      fill: "#ffffff",
      fontSize: 14,
    },
  };

  let newShape: dia.Cell;

  switch (shapeType) {
    case "rectangle":
      newShape = new shapes.standard.Rectangle({
        position,
        size: { width: defaultAttrs.width, height: defaultAttrs.height },
        ports,
        attrs: {
          body: {
            ...baseAttrs.body,
            rx: 8,
            ry: 8,
          },
          label: baseAttrs.label,
        },
        pressao: 20,
      });
      break;

    case "circle":
      newShape = new shapes.standard.Circle({
        position,
        size: { width: defaultAttrs.width, height: defaultAttrs.height },
        ports,
        attrs: baseAttrs,
        pressao: 0,
      });
      break;

    case "diamond":
      newShape = new shapes.standard.Polygon({
        position,
        size: { width: defaultAttrs.width, height: defaultAttrs.height },
        ports,
        attrs: {
          body: {
            ...baseAttrs.body,
            refPoints: '0,50 50,0 100,50 50,100',
          },
          label: baseAttrs.label,
        },
        pressao: 5,
      });
      break;

    default:
      throw new Error(`Tipo de shape desconhecido: ${shapeType}`);
  }

  return newShape;
};