import React from "react";

interface TabProps {
  label: string;
  isActive: boolean;
  onActivate: () => void;
  onClose: () => void;
  canClose: boolean;
}

const Tab: React.FC<TabProps> = ({ label, isActive, onActivate, onClose, canClose }) => {
  return (
    <div className="diagram-tabs__button-group">
      <button
        className={`diagram-tabs__button ${isActive ? 'diagram-tabs__button--active' : ''}`}
        onClick={onActivate}
      >
        {label}
      </button>
      {canClose && (
        <button className="diagram-tabs__close" onClick={onClose}>
          ✕
        </button>
      )}
    </div>
  );
};

export default Tab;