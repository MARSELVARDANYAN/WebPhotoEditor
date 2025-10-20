
export interface CropArea{
    x: number,
    y: number,
    width: number,
    height: number
}

export interface ResizeSettings {
    width: number,
    height: number
    lockAspect: boolean
}

export interface EditorState {
    tool: "select" | "draw" | "crop" | "resize" | null,
    brushSize: number,
    color: string,
    zoomLevel: number,
    undoStack: string[],    
    redoStack: string[],
    cropArea?: CropArea,
    resizeSettings?: ResizeSettings
}

export const initialState: EditorState = {
    tool: null,
    brushSize: 5,
    color: "#000000",
    zoomLevel: 1,
    undoStack: [],
    redoStack: [],
}