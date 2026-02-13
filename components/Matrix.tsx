import React, { useState, useRef, useCallback } from 'react';
import { Quadrant } from './Quadrant';
import { PreviewPanel } from './PreviewPanel';
import { Task } from '../types';

export const Matrix: React.FC = () => {
  const [hoveredTask, setHoveredTask] = useState<Task | null>(null);
  const [panelPos, setPanelPos] = useState({ x: 0, y: 0 });
  const hoverTimeoutRef = useRef<number | null>(null);

  const handleHoverStart = useCallback((task: Task, rect: DOMRect) => {
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
    }
    
    hoverTimeoutRef.current = window.setTimeout(() => {
      setHoveredTask(task);
      setPanelPos({
        x: rect.left + rect.width / 2,
        y: rect.bottom + 12,
      });
    }, 300); // 300ms debounce
  }, []);

  const handleHoverEnd = useCallback(() => {
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
    }
    
    // Delay hiding to allow moving mouse to the panel
    hoverTimeoutRef.current = window.setTimeout(() => {
      setHoveredTask(null);
    }, 200); 
  }, []);

  // When mouse enters panel, cancel the hide timeout
  const handlePanelEnter = useCallback(() => {
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
    }
  }, []);

  // When mouse leaves panel, resume hide
  const handlePanelLeave = useCallback(() => {
    handleHoverEnd();
  }, [handleHoverEnd]);

  return (
    <>
      <div 
        id="matrix-container"
        className="w-full max-w-[1400px] mx-auto bg-gray-200 dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden
                   flex flex-col h-auto
                   md:grid md:grid-cols-2 md:grid-rows-2 md:aspect-video lg:aspect-square md:gap-0.5 md:h-auto"
      >
        <Quadrant
          id="q2"
          className="bg-q2-bg text-q2-text min-h-[350px] md:min-h-0"
          onHoverTask={handleHoverStart}
          onLeaveTask={handleHoverEnd}
        />
        <Quadrant
          id="q1"
          className="bg-q1-bg text-q1-text min-h-[350px] md:min-h-0"
          onHoverTask={handleHoverStart}
          onLeaveTask={handleHoverEnd}
        />
        <Quadrant
          id="q3"
          className="bg-q3-bg text-q3-text min-h-[350px] md:min-h-0"
          onHoverTask={handleHoverStart}
          onLeaveTask={handleHoverEnd}
        />
        <Quadrant
          id="q4"
          className="bg-q4-bg text-q4-text min-h-[350px] md:min-h-0"
          onHoverTask={handleHoverStart}
          onLeaveTask={handleHoverEnd}
        />
      </div>
      
      <PreviewPanel 
        task={hoveredTask} 
        position={panelPos} 
        onMouseEnter={handlePanelEnter}
        onMouseLeave={handlePanelLeave}
      />
    </>
  );
};