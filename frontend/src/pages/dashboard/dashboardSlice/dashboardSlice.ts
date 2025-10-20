import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  initialState,
  type EditorState,
  type CropArea,
  type ResizeSettings,
} from "../dashboardTypes/types";

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: initialState,
  reducers: {
    setTool: (state, action: PayloadAction<EditorState["tool"]>) => {
      state.tool = action.payload;
    },
    setBrushSize: (state, action: PayloadAction<number>) => {
      state.brushSize = action.payload;
    },
    setColor: (state, action: PayloadAction<string>) => {
      state.color = action.payload;
    },
    setZoomLevel: (state, action: PayloadAction<number>) => {
      state.zoomLevel = action.payload;
    },
    setCropArea: (state, action: PayloadAction<CropArea | undefined>) => {
      state.cropArea = action.payload;
    },
    setResizeSettings: (
      state,
      action: PayloadAction<ResizeSettings | undefined>
    ) => {
      state.resizeSettings = action.payload;
    },
    pushUndo: (state, action: PayloadAction<string>) => {
      state.undoStack.push(action.payload);
    },
    popUndo: (state) => {
      if (state.undoStack.length > 0) {
        const last = state.undoStack.pop()!;
        state.redoStack.push(last);
      }
    },
    pushRedo: (state, action: PayloadAction<string>) => {
      state.redoStack.push(action.payload);
    },
    popRedo: (state) => {
      if (state.redoStack.length > 0) {
        const last = state.redoStack.pop()!;
        state.undoStack.push(last);
      }
    },
  },
});

export const {
  setTool,
  setBrushSize,
  setColor,
  setZoomLevel,
  setCropArea,
  setResizeSettings,
  pushUndo,
  popUndo,
  pushRedo,
  popRedo,
} = dashboardSlice.actions;
export default dashboardSlice.reducer;
