/**
 * Apply a semi-transparent "ProShot Preview" watermark to a base64 image
 * Returns a new base64 data URL with watermark drawn on Canvas.
 */
export async function applyWatermark(
  imageBase64: string,
  watermarkText: string = "PROSHOT PREVIEW"
): Promise<string> {
  if (typeof window === "undefined") {
    // Server side fallback or return original if canvas unavailable
    return imageBase64;
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        resolve(imageBase64);
        return;
      }

      // Draw original image
      ctx.drawImage(img, 0, 0);

      // Watermark setup
      const fontSize = Math.max(24, Math.floor(img.width / 12));
      ctx.font = `900 ${fontSize}px var(--font-outfit, sans-serif)`;
      ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
      ctx.strokeStyle = "rgba(0, 0, 0, 0.35)";
      ctx.lineWidth = Math.max(1.5, fontSize / 20);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Rotate canvas for diagonal text repeats
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((-30 * Math.PI) / 180);

      const stepY = fontSize * 3.5;
      const stepX = fontSize * 7;
      const rangeX = Math.sqrt(canvas.width * canvas.width + canvas.height * canvas.height);

      for (let y = -rangeX; y <= rangeX; y += stepY) {
        for (let x = -rangeX; x <= rangeX; x += stepX) {
          ctx.strokeText(watermarkText, x, y);
          ctx.fillText(watermarkText, x, y);
        }
      }

      ctx.restore();

      // Lock border badge at bottom
      const badgeHeight = Math.max(36, Math.floor(img.height / 20));
      ctx.fillStyle = "rgba(15, 23, 42, 0.82)";
      ctx.fillRect(0, canvas.height - badgeHeight, canvas.width, badgeHeight);

      ctx.fillStyle = "#ffffff";
      ctx.font = `700 ${Math.max(12, Math.floor(badgeHeight * 0.4))}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(
        "🔒 PROSHOT PREVIEW — WATERMARK REMOVED UPON UNLOCK",
        canvas.width / 2,
        canvas.height - badgeHeight / 2
      );

      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = (err) => {
      console.error("Watermark image error:", err);
      resolve(imageBase64);
    };
    img.src = imageBase64;
  });
}
