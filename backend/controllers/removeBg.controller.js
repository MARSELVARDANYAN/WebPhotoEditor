import FormData from "form-data";
import fetch from "node-fetch";

const removeBg = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const formData = new FormData();
    formData.append("image", req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });

    console.log(formData);
    const response = await fetch("https://api.picsart.io/tools/1.0/removebg", {
      method: "POST",
      headers: {
        "X-Picsart-API-Key": process.env.PICSART_API_KEY,
      },
      body: formData,
    });

    if (!response.ok) {
      const text = await response.text();
      return res.status(response.status).send(text);
    }

    const buffer = await response.arrayBuffer();
    res.set("Content-Type", "image/png");
    res.send(Buffer.from(buffer));
  } catch (err) {
    console.error("RemoveBG proxy error:", err);
    res.status(500).json({ message: "Server error while removing background" });
  }
};

export default removeBg;
