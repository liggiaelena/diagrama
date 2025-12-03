import { dia, shapes } from "@joint/core";

export type TabState = {
  id: string;
  label: string;
  graph: dia.Graph;
  namespace: typeof shapes;
  containerRef: React.RefObject<HTMLDivElement | null>;
  paperRef: React.RefObject<dia.Paper | null>;
};
