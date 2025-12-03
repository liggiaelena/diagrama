import { dia } from "@joint/core";
import type { PaletteShape } from "../palette/types";
import { createShapeFactory } from "../../factories/ShapesFactory";
import type { RefObject } from "react";

/**
 * Handles the drag start event for shapes.
 */
export const handleShapeDragStart = (
  e: React.DragEvent,
  shape: PaletteShape
) => {
  e.dataTransfer.effectAllowed = "copy";
  e.dataTransfer.setData("shapeType", shape.id);
  e.dataTransfer.setData("shapeData", JSON.stringify(shape.defaultAttrs));
};

/**
 * Handles the drag over event to allow dropping.
 */
export const handleDragOver = (e: React.DragEvent) => {
  e.preventDefault();
  e.dataTransfer.dropEffect = "copy";
};

/**
 * Handles the drop event to create shapes or links.
 */
export const handleDrop = (
  e: React.DragEvent,
  graph: dia.Graph,
  paperRef: RefObject<dia.Paper | null>
) => {
  e.preventDefault();
  if (!paperRef.current) {
    console.error("Paper reference is null. Cannot handle drop event.");
    return;
  }

  const shapeType = e.dataTransfer.getData("shapeType") as PaletteShape["id"];
  const shapeDataStr = e.dataTransfer.getData("shapeData");
  const shapeData = JSON.parse(shapeDataStr);

  // Calculate position relative to the Paper
  const paperEl = paperRef.current.el as HTMLElement;
  const rect = paperEl.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  try {
    const newShape = createShapeFactory({
      shapeType,
      position: { x, y },
      defaultAttrs: shapeData,
    });

    newShape.addTo(graph);
    console.log("Shape created:", newShape);
  } catch (error) {
    console.error("Error creating shape:", error);
  }
};