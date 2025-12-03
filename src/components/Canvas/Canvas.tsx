import { useState, useRef } from "react";
import type { TabState } from "./types";
import Diagram from "../diagram/Diagram";
import "./Canvas.scss";
import { createNewTab } from "../../factories/TabFactory";
import Tab from "../tab/Tab";

const Canvas = () => {
  const initialTabs = useRef<TabState[]>([createNewTab("tab-1", "Diagrama 1")]).current;
  const [tabs, setTabs] = useState<TabState[]>(initialTabs);
  const [activeTabId, setActiveTabId] = useState<string>("tab-1");

  // Adiciona nova aba
  const addTab = () => {
    const newId = `tab-${Date.now()}`;
    const newTab = createNewTab(newId, `Diagrama ${tabs.length + 1}`);
    setTabs([...tabs, newTab]);
    setActiveTabId(newId);
  };

  // Remove aba
  const removeTab = (id: string) => {
    if (tabs.length === 1) return;
    const newTabs = tabs.filter(t => t.id !== id);
    setTabs(newTabs);
    
    // se removeu a aba ativa, muda para a primeira
    if (activeTabId === id) {
      setActiveTabId(newTabs[0].id);
    }
  };

  const activeTab = tabs.find(t => t.id === activeTabId);

  return (
    <div className="diagram-tabs">
      <div className="diagram-tabs__content">
        {tabs.map(tab => (
          <div
            key={tab.id}
            className="diagram-tabs__diagram-wrapper"
            style={{ display: activeTab?.id === tab.id ? 'flex' : 'none' }}
          >
            <Diagram
              graph={tab.graph}
              namespace={tab.namespace}
              containerRef={tab.containerRef}
              paperRef={tab.paperRef}
            />
          </div>
        ))}
      </div>
      <div className="diagram-tabs__header">
        {tabs.map(tab => (
          <Tab
            key={tab.id}
            label={tab.label}
            isActive={activeTab?.id === tab.id}
            onActivate={() => setActiveTabId(tab.id)}
            onClose={() => removeTab(tab.id)}
            canClose={tabs.length > 1}
          />
        ))}
        <button className="diagram-tabs__add" onClick={addTab}>
          + Nova Aba
        </button>
      </div>
    </div>
  );
};

export default Canvas;
