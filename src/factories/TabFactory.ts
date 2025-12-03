import { dia, shapes } from "@joint/core";
import type { TabState } from "../components/Canvas/types";

export const createNewTab = (id: string, label: string): TabState => {
  const namespace = { ...shapes };
  const graph = new dia.Graph({}, { cellNamespace: namespace });

  return {
    id,
    label,
    graph,
    namespace,
    containerRef: { current: null },
    paperRef: { current: null },
  };
};