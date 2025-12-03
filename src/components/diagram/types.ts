import { dia, shapes } from "@joint/core";

export type DiagramProps = {
  graph: dia.Graph;
  namespace: typeof shapes;
  containerRef: React.RefObject<HTMLDivElement | null>;
  paperRef: React.RefObject<dia.Paper | null>;
};
