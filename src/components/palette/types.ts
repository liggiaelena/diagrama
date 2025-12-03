export type ShapeType = 'rectangle' | 'circle' | 'diamond';

export type PaletteShape = {
  id: ShapeType;
  label: string;
  icon: string; // emoji ou símbolo simples
  defaultAttrs: {
    width: number;
    height: number;
    fill: string;
    stroke: string;
  };
};

export type PaletteItemProps = {
  shape: PaletteShape;
  onDragStart: (e: React.DragEvent, shape: PaletteShape) => void;
};

export type PaletteProps = {
  onShapeDragStart: (e: React.DragEvent, shape: PaletteShape) => void;
};