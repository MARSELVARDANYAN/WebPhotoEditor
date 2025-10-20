import { useState, useRef, useEffect } from "react";
import * as fabric from "fabric";
import { Button } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import LeftSide from "../leftSide/LeftSide";
import RightSide from "../rightSide/RightSide";
import styles from "./main.module.css";
import { Rect } from "fabric";
import { CanvasContext } from "./contex";
import type { CanvasContextType } from "./types";
import {
  saveCanvasData,
  loadCanvasData,
  removeCanvasData,
} from "../../../../db/db";
import { removeBg } from "../../../../api/removeBg";

const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB

const Main: React.FC = () => {
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null);
  const [drawSize, setDrawSize] = useState<number>(4);
  const [drawColor, setDrawColor] = useState<string>("#000000ff");

  const [resizeWidth, setResizeWidth] = useState<number>(0);
  const [resizeHeight, setResizeHeight] = useState<number>(0);

  const cropRectRef = useRef<fabric.Rect | null>(null);
  const [cropMode, setCropMode] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [imageLoaded, setImageLoaded] = useState<boolean>(
    !!localStorage.getItem("imageLoaded")
  );

  // ---------------------- INIT CANVAS ----------------------
  useEffect(() => {
    if (!canvasRef.current) return;
    const initCanvas = new fabric.Canvas(canvasRef.current, {
      backgroundColor: "#0c111c",
      width: 1400,
      height: 750,
    });
    canvasRef.current.style.borderRadius = "8px";
    setCanvas(initCanvas);

    return () => initCanvas.dispose();
  }, []);

  useEffect(() => {
    if (!canvas) return;

    const restoreCanvas = async () => {
      // Load image
      const blob = await loadCanvasData("uploadedImage");
      if (blob) {
        const url = URL.createObjectURL(blob);
        const image = new Image();
        image.onload = () => {
          const fabricImg = new fabric.Image(image, { left: 0, top: 0 });
          canvas.clear();
          canvas.add(fabricImg);

          setImageLoaded(true);
          canvas.renderAll();
          URL.revokeObjectURL(url);
        };
        image.src = url;
      }

      const json = await loadCanvasData("canvasHistory");
      if (json) {
        canvas.loadFromJSON(json, () => canvas.renderAll());
      }
    };

    restoreCanvas();
  }, [canvas]);

  const saveState = async () => {
    if (!canvas) return;
    const json = canvas.toJSON();
    await saveCanvasData("canvasHistory", json);
  };

  // ---------------------- CLEAR CANVAS ----------------------
  const clearCanvas = async () => {
    if (!canvas) return;

    canvas.clear();
    canvas.backgroundColor = "#0c111c";
    canvas.renderAll();

    await removeCanvasData("uploadedImage");
    await removeCanvasData("canvasHistory");

    localStorage.removeItem("imageLoaded");
    setImageLoaded(false);

    console.log("Canvas cleared!");
  };

  // ---------------------- TRACK CHANGES ----------------------
  useEffect(() => {
    if (!canvas) return;
    const update = () => saveState();
    canvas.on("object:added", update);
    canvas.on("object:modified", update);
    canvas.on("object:removed", update);
    canvas.on("path:created", update);

    return () => {
      canvas.off("object:added", update);
      canvas.off("object:modified", update);
      canvas.off("object:removed", update);
      canvas.off("path:created", update);
    };
  }, [canvas]);

  // ---------------------- IMAGE UPLOAD ----------------------
  const handleButtonClick = () => fileInputRef.current?.click();

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];

      if (file.size > MAX_IMAGE_SIZE) {
        alert("Image too large! Max size 10MB.");
        return;
      }

      const reader = new FileReader();
      reader.onload = async () => {
        const image = new Image();
        image.onload = async () => {
          canvas?.clear();
          const fabricImg = new fabric.Image(image, { left: 0, top: 0 });
          canvas?.add(fabricImg);
          setImageLoaded(true);

          const blob = file;
          await saveCanvasData("uploadedImage", blob);

          const json = canvas?.toJSON();
          await saveCanvasData("canvasHistory", json);
        };
        image.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  // ---------------------- SHAPES ----------------------
  const rectangle = () => {
    if (!canvas) return;
    const rect = new Rect({
      left: 100,
      top: 100,
      width: 100,
      height: 100,
      fill: drawColor,
    });
    canvas.add(rect);
    canvas.renderAll();
    saveState();
  };

  const circle = () => {
    if (!canvas) return;
    const circle = new fabric.Circle({
      left: 200,
      top: 200,
      radius: 50,
      fill: drawColor,
    });
    canvas.add(circle);
    canvas.renderAll();
    saveState();
  };

  // ---------------------- DRAW ----------------------
  const draw = () => {
    if (!canvas) return;
    canvas.isDrawingMode = !canvas.isDrawingMode;

    if (!canvas.freeDrawingBrush)
      canvas.freeDrawingBrush = new fabric.PencilBrush(canvas);

    const brush = canvas.freeDrawingBrush as fabric.PencilBrush;
    brush.width = drawSize;
    brush.color = drawColor;

    canvas.renderAll();
    saveState();
  };

  // ---------------------- RESIZE ----------------------
  const resize = () => {
    if (!canvas) return;
    const objects = canvas.getObjects("image");
    if (objects.length === 0) return alert("No images on canvas!");
    const img = objects[objects.length - 1] as fabric.Image;
    if (img && resizeWidth > 0 && resizeHeight > 0) {
      img.scaleX = resizeWidth / img.width!;
      img.scaleY = resizeHeight / img.height!;
      canvas.renderAll();
      saveState();
    } else alert("Invalid dimensions!");
  };

  // ---------------------- CROP ----------------------
  const startCrop = () => {
    if (!canvas) return;
    setCropMode(true);
    if (cropRectRef.current) canvas.remove(cropRectRef.current);

    const cropRect = new fabric.Rect({
      left: 100,
      top: 100,
      width: 300,
      height: 300,
      fill: "rgba(0,0,0,0.2)",
      stroke: "#00e1ff",
      strokeWidth: 2,
      selectable: true,
      hasControls: true,
      lockRotation: true,
    });

    cropRectRef.current = cropRect;
    canvas.add(cropRect);
    canvas.setActiveObject(cropRect);
  };

  const applyCrop = () => {
    if (!canvas || !cropRectRef.current) return;
    const cropRect = cropRectRef.current;
    const objects = canvas.getObjects("image");
    if (objects.length === 0) return;

    const imgObj = objects[0] as fabric.Image;
    const imgEl = imgObj.getElement() as HTMLImageElement;

    const scaleX = imgObj.scaleX || 1;
    const scaleY = imgObj.scaleY || 1;

    const left = (cropRect.left! - (imgObj.left || 0)) / scaleX;
    const top = (cropRect.top! - (imgObj.top || 0)) / scaleY;
    const width = cropRect.width! / scaleX;
    const height = cropRect.height! / scaleY;

    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = width;
    tempCanvas.height = height;
    const ctx = tempCanvas.getContext("2d")!;
    ctx.drawImage(imgEl, left, top, width, height, 0, 0, width, height);

    const croppedImg = new Image();
    croppedImg.src = tempCanvas.toDataURL("image/png");
    croppedImg.onload = () => {
      const newImg = new fabric.Image(croppedImg, {
        left: imgObj.left,
        top: imgObj.top,
      });
      canvas.remove(imgObj);
      canvas.remove(cropRect);
      canvas.add(newImg);
      canvas.renderAll();
      saveState();
      localStorage.setItem("uploadedImage", croppedImg.src);
      setCropMode(false);
      cropRectRef.current = null;
    };
  };

  // ---------------------- ZOOM ----------------------
  const zoomIn = () => {
    if (!canvas) return;
    canvas.setZoom(canvas.getZoom() * 1.2);
    canvas.renderAll();
    saveState();
  };
  const zoomOut = () => {
    if (!canvas) return;
    canvas.setZoom(canvas.getZoom() / 1.2);
    canvas.renderAll();
    saveState();
  };

  // ---------------------- EXPORT ----------------------
  const exportCanvas = (
    format: "png" | "jpeg" | "original",
    returnData = false
  ): string | void => {
    if (!canvas) return;
    let dataURL: string;
    if (format === "original") {
      const imgObj = canvas.getObjects("image")[0] as fabric.Image | undefined;
      if (!imgObj) return;
      dataURL = imgObj.getSrc();
    } else {
      dataURL = canvas.toDataURL({ format, quality: 1, multiplier: 2 });
    }
    if (returnData) return dataURL;
    const link = document.createElement("a");
    link.href = dataURL;
    link.download = `canvas.${format}`;
    link.click();
  };

 const handleRemoveBg = async () => {
  if (!canvas) return;
  const objects = canvas.getObjects("image");
  if (objects.length === 0) return alert("Please upload an image first!");

  const imgObj = objects[0] as fabric.Image;
  const imageEl = imgObj.getElement() as HTMLImageElement;

  if (!imageEl.src.startsWith("data:")) return alert("Invalid image source");

  try {
    const blob = dataURLtoBlob(imageEl.src);
    const file = new File([blob], "image.png", { type: "image/png" });
    const formData = new FormData();
    formData.append("image", file);

    const res = await removeBg(formData);

    if (!res.ok) {
      const text = await res.text();
      console.error("Backend RemoveBG error:", text);
      alert("Failed to remove background");
      return;
    }

    const json = await res.json();
    const resultURL = json.data.url;
    if (!resultURL) throw new Error("No URL returned from RemoveBG API");

    const newImg = new Image();
    newImg.crossOrigin = "anonymous"; 
    newImg.src = resultURL;
    newImg.onload = () => {
      const fabricImg = new fabric.Image(newImg, {
        left: imgObj.left,
        top: imgObj.top,
        scaleX: imgObj.scaleX,
        scaleY: imgObj.scaleY,
        angle: imgObj.angle,
      });

      canvas.remove(imgObj);
      canvas.add(fabricImg);
      canvas.setActiveObject(fabricImg);
      canvas.renderAll();
    };
  } catch (err) {
    console.error("Background removal error:", err);
    alert("Background removal failed!");
  }
};

function dataURLtoBlob(dataURL: string) {
  const [header, base64] = dataURL.split(",");
  const mime = header.match(/:(.*?);/)![1];
  const binary = atob(base64);
  const array = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) array[i] = binary.charCodeAt(i);
  return new Blob([array], { type: mime });
}






  const contextValue: CanvasContextType = {
    rectangle,
    handleRemoveBg,
    startCrop,
    applyCrop,
    circle,
    Undo: () => {},
    Redo: () => {},
    draw,
    canvas,
    exportCanvas,
    clearCanvas,
    zoomIn,
    zoomOut,
    resize,
    setResizeWidth,
    setResizeHeight,
    setDrawSize,
    setDrawColor,
  };

  // ---------------------- RENDER ----------------------
  return (
    <main className={styles.ContainerMain}>
      <CanvasContext.Provider value={{ ...contextValue }}>
        <LeftSide />
        <div
          className={styles.canvasContent}
          style={{ display: imageLoaded ? "flex" : "none" }}
        >
          <canvas ref={canvasRef} id="canvas" />
        </div>

        {!imageLoaded && (
          <div className={styles.DropContent}>
            <p>Drag & Drop or Click to Upload</p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
            <Button
              variant="contained"
              color="primary"
              startIcon={<CloudUploadIcon />}
              onClick={handleButtonClick}
            >
              Upload Image
            </Button>
          </div>
        )}
        <RightSide />
      </CanvasContext.Provider>
    </main>
  );
};

export default Main;
