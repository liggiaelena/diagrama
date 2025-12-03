import { useEffect, useState } from "react";
import { dia } from "@joint/core";
import type { DiagramProps } from "./types";
import Palette from "../palette/Palette";
import { handleShapeDragStart, handleDragOver, handleDrop } from "./dragAndDrop";
import "./Diagram.scss";

const Diagram = ({ graph, namespace, containerRef, paperRef }: DiagramProps) => {
  const [selectedPressure, setSelectedPressure] = useState<number | null>(null);
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    if (paperRef.current) {
      return;
    }

    const paper = new dia.Paper({
      model: graph,
      cellViewNamespace: namespace,
      el: container,
      width: container.clientWidth || 800,
      height: container.clientHeight || 600,
      gridSize: 10,
      async: true,
    });

    paperRef.current = paper;

    paper.on('link:connect', function(linkView, _, elementView) {
      const link = linkView.model;
      const source = link.get('source');
      const sourceId = source.id || null;
      const sourceElement = sourceId ? graph.getCell(sourceId) : null;

      const pressao = sourceElement?.attributes.pressao || 0;
      if(pressao !== 0 && elementView.model.attributes.pressao == 0) {
        elementView.model.attributes.pressao = pressao;
        console.log("Elemento atualizado para:", elementView.model.attributes);
      }
    });

    paper.on('link:pointerup', function(linkView) {
      const link = linkView.model;
      const source = link.get('source');
      const target = link.get('target');

      if (!source.id || !target.id) {
        graph.removeCells([link]);
        console.log("Link removido por não estar conectado a nenhuma porta.");
      }
    });

    paper.on('cell:pointerclick', function(cellView) {
      const pressure = cellView.model.attributes.pressao || null;
      setSelectedPressure(pressure);
    });

    const handleResize = () => {
      if (paperRef.current) {
        paperRef.current.setDimensions(container.clientWidth, container.clientHeight);
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };

  }, [graph, namespace, containerRef, paperRef]);

  return (
    <div className="diagram">
      <Palette onShapeDragStart={handleShapeDragStart} />
      <div
        ref={containerRef}
        className="diagram__container"
        onDragOver={handleDragOver}
        onDrop={(e) => handleDrop(e, graph, paperRef)}
      />
      <div>Pressão: {selectedPressure !== null ? selectedPressure : "Nenhuma"}</div>
    </div>
  );
};

export default Diagram;
