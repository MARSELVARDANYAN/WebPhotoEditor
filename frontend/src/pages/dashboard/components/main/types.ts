import * as fabric from "fabric";

export type CanvasContextType = {
  canvas: fabric.Canvas | null;
  draw: () => void;
  applyCrop: () => void;
  startCrop: () => void;
  rectangle: () => void;
  circle: () => void;
  Undo: () => void;
  Redo: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resize: (width: number, height: number) => void;
  setResizeWidth: (width: number) => void;
  setResizeHeight: (height: number) => void;
  exportCanvas: (
    format: "png" | "jpeg" | "original",
    returnData?: boolean
  ) => string | void;
  handleRemoveBg: () => void;
  setDrawSize: (size: number) => void;
  setDrawColor: (color: string) => void;
  clearCanvas: () => void;
};
