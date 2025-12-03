import type { PaletteProps, PaletteItemProps } from "./types";
import "./Palette.scss";
import { DEFAULT_SHAPES } from "./elements";

const PaletteItem = ({ shape, onDragStart }: PaletteItemProps) => {
  return (
    <div
      className="palette__item"
      draggable
      onDragStart={(e) => onDragStart(e, shape)}
      title={shape.label}
    >
      <div
        className="palette__item-preview"
        style={{
          backgroundColor: shape.defaultAttrs.fill,
          borderColor: shape.defaultAttrs.stroke,
        }}
      >
        <span className="palette__item-icon">{shape.icon}</span>
      </div>
      <div className="palette__item-label">{shape.label}</div>
    </div>
  );
};

const Palette = ({ onShapeDragStart }: PaletteProps) => {
  return (
    <div className="palette">
      <div className="palette__header">
        <h3 className="palette__title">Shapes</h3>
      </div>
      <div className="palette__items">
        {DEFAULT_SHAPES.map((shape) => (
          <PaletteItem
            key={shape.id}
            shape={shape}
            onDragStart={onShapeDragStart}
          />
        ))}
      </div>
    </div>
  );
};

export default Palette;
