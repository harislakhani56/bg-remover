import fetch from "node-fetch";
import FormData from "form-data";

export default async function handler(req, res) {
  try {
    const formData = new FormData();
    formData.append("image_file", req.body, "image.png");

    const r = await fetch("https://api.remove.bg/v1.0/removebg", {
      method: "POST",
      headers: { "X-Api-Key": process.env.REMOVEBG_API_KEY },
      body: formData
    });

    const buffer = await r.buffer();
    res.setHeader("Content-Type", "image/png");
    res.send(buffer);
  } catch (e) {
    res.status(500).json({ error: "Failed to process image" });
  }
}
