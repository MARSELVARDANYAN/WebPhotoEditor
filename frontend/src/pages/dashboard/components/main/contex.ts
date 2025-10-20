import { createContext } from "react";
import type { CanvasContextType } from "./types";

export const CanvasContext = createContext<CanvasContextType>({
  canvas: null,
  draw: () => {},
  // disableDraw: () => {},
  applyCrop: () => {},
  startCrop: () => {},
  rectangle: () => {},
  circle: () => {},
  // setBrush: () => {},
  Undo: () => {},
  Redo: () => {},
  zoomIn: () => {},
  zoomOut: () => {},
  resize: () => {},
  setResizeWidth: () => {},
  setResizeHeight: () => {},
  exportCanvas: () => {},
  handleRemoveBg: () => {},
  setDrawSize: () => {},
  setDrawColor: () => {},
  clearCanvas: () => {},
});
