//Não estamos usando mais este arquivo
//Mas imagino que no futuro pode ser importante manter este factory

import { dia, shapes } from "@joint/core";

export type LinkByPointsParams = {
  sourcePoint: { x: number; y: number };
  targetPoint: { x: number; y: number };
  stroke: string;
};

export const createLinkFactoryByPoints = (params: LinkByPointsParams): dia.Cell => {
  const { sourcePoint, targetPoint, stroke } = params;

  const link = new shapes.standard.Link({
    source: sourcePoint,
    target: targetPoint,
    connector: { name: "smooth" },
    router: { name: "orthogonal" },
    attrs: {
      line: {
        stroke,
        strokeWidth: 2,
        targetMarker: {
          type: "path",
          d: "M 10 -5 0 0 10 5 z",
        },
      },
    },
   
  });

  return link;
};