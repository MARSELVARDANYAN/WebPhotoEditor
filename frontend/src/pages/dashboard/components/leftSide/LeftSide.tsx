import React, { useEffect, useContext, useState } from "react";
import { IconButton, Tooltip } from "@mui/material";
import BrushIcon from "@mui/icons-material/Brush";
import CropIcon from "@mui/icons-material/Crop";
import CropSquareIcon from "@mui/icons-material/CropSquare";
import CircleIcon from "@mui/icons-material/Circle";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import ZoomOutIcon from "@mui/icons-material/ZoomOut";
import UndoIcon from "@mui/icons-material/Undo";
import RedoIcon from "@mui/icons-material/Redo";
import AspectRatioIcon from "@mui/icons-material/AspectRatio";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import CheckIcon from "@mui/icons-material/Check";
import styles from "./leftSide.module.css";
import { CanvasContext } from "../main/contex";
import type { CanvasContextType } from "../main/types";

const buttonStyle = {
  background: "#161b22",
  color: "#fff",
  padding: "15px",
  borderRadius: "10px",
  border: "1px solid #30363d",
  transition: "all 0.2s ease",
  "&:hover": {
    background: "#238636",
    transform: "scale(1.1)",
  },
};

const activeButtonStyle = {
  ...buttonStyle,
  background: "#238636",
};

const LeftSide: React.FC = () => {
  const {
    canvas,
    draw,
    applyCrop,
    startCrop,
    rectangle,
    circle,
    // setBrush,
    handleRemoveBg,
    Undo,
    Redo,
    zoomIn,
    zoomOut,
    resize,
  } = useContext<CanvasContextType>(CanvasContext);

  useEffect(() => {
    if (canvas) {
      canvas.selection = false;
      canvas.renderAll();
    }
  }, [canvas]);

  const [activeTool, setActiveTool] = useState<string | null>(null);

  // const addFrameToCanvas = () => {
  //   const frameName = `Frame ${canvas?.getObjects("rect").length + 1}`;

  //   const frame: Rect = new Rect({
  //     left: 100,
  //     top: 100,
  //     width: 200,
  //     height: 200,
  //     fill: "transparent",
  //     stroke: "red",
  //     sttrokeWidth: 1,
  //     selectable: true,
  //     evented: true,
  //     name: frameName,
  //   });
  //   canvas?.add(frame);
  //   canvas?.renderAll();

  //   const maintainStrokeWidth = (object) => {
  //     const scaleX = object.scaleX || 1;
  //     const scaleY = object.scaleY || 1;

  //     object.set({
  //       width: object.width * scaleX,
  //       height: object.height * scaleY,
  //       scaleX: 1,
  //       scaleY: 1,
  //       strokeWidth: 1,
  //     });

  //     object.setCoords();
  //   };

  //   frame.on("scaling", () => {
  //     maintainStrokeWidth(frame)
  //   canvas?.renderAll();
  // });

  //    frame.on("modified", () => {
  //      maintainStrokeWidth(frame);
  //      canvas?.renderAll();
  //    });

  //    onFramesUpdated();

  // };

  return (
    <div className={styles.ContainerLeftSide}>
      <Tooltip title={"Start drawing Selection"}>
        <IconButton sx={buttonStyle} onClick={draw}>
          <BrushIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Start Crop Selection">
        <IconButton
          sx={buttonStyle}
          onClick={() => {
            setActiveTool("crop");
            startCrop();
          }}
        >
          <CropIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Start Rectangle Selection">
        <IconButton sx={buttonStyle} onClick={rectangle}>
          <CropSquareIcon />
        </IconButton>
      </Tooltip>
      <Tooltip title="Start Rectangle Selection">
        <IconButton sx={buttonStyle} onClick={circle}>
          <CircleIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Resize Canvas">
        <IconButton sx={buttonStyle} onClick={() => resize(0, 0)}>
          <AspectRatioIcon />
        </IconButton>
      </Tooltip>

      {activeTool === "crop" && (
        <Tooltip title="Apply Crop">
          <IconButton
            sx={activeButtonStyle}
            onClick={() => {
              setActiveTool(null);
              applyCrop();
            }}
          >
            <CheckIcon />
          </IconButton>
        </Tooltip>
      )}

      <Tooltip title="Zoom In">
        <IconButton
          sx={buttonStyle}
          onClick={zoomIn}
        >
          <ZoomInIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Zoom Out">
        <IconButton
          sx={buttonStyle}
          onClick={zoomOut}
        >
          <ZoomOutIcon />
        </IconButton>
      </Tooltip>
       
      <Tooltip title="Remove Background">
        <IconButton
          sx={{
            ...buttonStyle,
            background: "#1f6feb",
            margin: "10px 0",
          }}
          onClick={handleRemoveBg}
        >
          <AutoFixHighIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Undo">
        <IconButton sx={buttonStyle} 
        onClick={Undo}
        >
          <UndoIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Redo">
        <IconButton sx={buttonStyle} 
        onClick={Redo}
        >
          <RedoIcon />
        </IconButton>
      </Tooltip> 
    </div>
  );
};

export default LeftSide;
