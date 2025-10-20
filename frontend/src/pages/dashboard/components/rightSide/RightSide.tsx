import { useEffect, useState, useContext } from "react";
import { FaLink } from "react-icons/fa6";
import { IconButton, Tooltip, Modal, Box, Button } from "@mui/material";
import ShareIcon from "@mui/icons-material/Share";
import DownloadIcon from "@mui/icons-material/Download";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import styles from "./rightSide.module.css";
import { CanvasContext } from "../main/contex";
import type { CanvasContextType } from "../main/types";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";
import { Dialog, DialogTitle, DialogActions } from "@mui/material";

function RightSide() {
  const [width, setWidth] = useState(1200);
  const [height, setHeight] = useState(800);

  const [drawSize, setDrawRightSize] = useState<number>(4);
  const [drawColor, setDrawRightColor] = useState<string>("black");

  const [isLocked, setIsLocked] = useState(true);
  const [sharePreview, setSharePreview] = useState<string | null>(null);
  const [openConfirm, setOpenConfirm] = useState(false);

  const {
    setResizeHeight,
    setResizeWidth,
    exportCanvas,
    setDrawColor,
    setDrawSize,
    clearCanvas,
  } = useContext<CanvasContextType>(CanvasContext);

  const toggleLock = () => setIsLocked(!isLocked);

  useEffect(() => {
    setResizeHeight(height);
    setResizeWidth(width);
  }, [width, height, setResizeHeight, setResizeWidth]);

  useEffect(() => {
    setDrawSize(drawSize);
    setDrawColor(drawColor);
  }, [drawSize, drawColor, setDrawSize, setDrawColor]);

  const handleDrawSizeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newSize = parseInt(event.target.value);
    setDrawRightSize(newSize);
  };

  const handleDrawColorChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newColor = event.target.value;
    setDrawRightColor(newColor);
  };

  const handleShare = async () => {
    if (!exportCanvas) return;

    const dataURL = exportCanvas("png", true) as string;
    if (!dataURL) {
      alert("Failed to export canvas");
      return;
    }

    try {
      const response = await fetch(dataURL);
      const blob = await response.blob();
      const file = new File([blob], "shared-image.png", { type: "image/png" });

      const shortURL = URL.createObjectURL(blob);

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "Shared from my Canvas App",
          text: "Check out this image!",
        });
      } else {
        setSharePreview(shortURL);
      }
    } catch (error) {
      console.error("Share failed:", error);
      alert("Share failed. Try again!");
    }
  };

  const handleCopyLink = async () => {
    if (!sharePreview) return;
    try {
      await navigator.clipboard.writeText(sharePreview);
      alert("Short link copied!");
    } catch {
      alert("Failed to copy link!");
    }
  };

  const handleDownload = async () => {
    if (!exportCanvas) return;
    exportCanvas("png");
  };

  return (
    <div className={styles.settingsPanel}>
      <div className={styles.section}>
        <h3>Resize</h3>
        <div className={styles.inputGroup}>
          <div className={styles.inputItem}>
            <label htmlFor="widthInput">Width</label>
            <input
              id="widthInput"
              type="number"
              value={width}
              onChange={(e) => setWidth(parseInt(e.target.value))}
            />
          </div>

          <div className={styles.inputItem}>
            <label htmlFor="heightInput">Height</label>
            <input
              id="heightInput"
              type="number"
              value={height}
              onChange={(e) => setHeight(parseInt(e.target.value))}
            />
          </div>

          <button
            onClick={toggleLock}
            className={`${styles.iconButton} ${isLocked ? styles.active : ""}`}
            title="Aspect Ratio Lock"
          >
            <FaLink color="white" />
          </button>
        </div>
      </div>

      <div className={styles.section}>
        <h3>Brush</h3>
        <div className={styles.inputGroup}>
          <div className={styles.inputItem}>
            <label htmlFor="colorInput">Color</label>
            <input
              id="colorInput"
              type="text"
              defaultValue={drawColor}
              onChange={handleDrawColorChange}
            />
          </div>
          <div className={styles.inputItem}>
            <label htmlFor="sizeInput">Size</label>
            <input
              id="sizeInput"
              type="text"
              defaultValue={drawSize}
              onChange={handleDrawSizeChange}
            />
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h3>Export Options</h3>
        <div className={styles.exportGroup}>
          <button
            className={styles.panelButton}
            onClick={() => exportCanvas?.("png")}
          >
            PNG
          </button>
          <button
            className={styles.panelButton}
            onClick={() => exportCanvas?.("jpeg")}
          >
            JPEG
          </button>
          <button
            className={styles.panelButton}
            onClick={() => exportCanvas?.("original")}
          >
            Original
          </button>
        </div>
      </div>

      <Button
        variant="contained"
        color="error"
        startIcon={<DeleteSweepIcon />}
        onClick={() => setOpenConfirm(true)}
      >
        Clear Canvas
      </Button>

      <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
        <DialogTitle>Are you sure you want to clear the canvas?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
          <Button
            onClick={() => {
              clearCanvas();
              setOpenConfirm(false);
            }}
            color="error"
            variant="contained"
          >
            Yes, Clear
          </Button>
        </DialogActions>
      </Dialog>

      <div className={styles.bottomToolbar}>
        <Tooltip title="Share">
          <IconButton
            color="primary"
            className={styles.toolbarButton}
            onClick={handleShare}
          >
            <ShareIcon />
          </IconButton>
        </Tooltip>

        <Tooltip title="Download">
          <IconButton
            color="success"
            className={styles.toolbarButton}
            onClick={handleDownload}
          >
            <DownloadIcon />
          </IconButton>
        </Tooltip>

        <Tooltip title="Export">
          <IconButton
            color="warning"
            className={styles.toolbarButton}
            onClick={() => exportCanvas?.("png")}
          >
            <FileUploadIcon />
          </IconButton>
        </Tooltip>
      </div>

      <Modal open={!!sharePreview} onClose={() => setSharePreview(null)}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "#222",
            p: 3,
            borderRadius: 2,
            color: "#fff",
            boxShadow: 24,
            width: "90%",
            maxWidth: 500,
          }}
        >
          <h3>Preview & Share</h3>
          {sharePreview && (
            <img
              src={sharePreview}
              alt="Preview"
              style={{
                width: "100%",
                borderRadius: "8px",
                marginBottom: "1rem",
              }}
            />
          )}
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Button variant="contained" color="info" onClick={handleCopyLink}>
              Copy Link
            </Button>
            <Button
              variant="outlined"
              color="error"
              onClick={() => setSharePreview(null)}
            >
              Close
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  );
}

export default RightSide;
