import { useEffect } from "react";
import { FastAverageColor } from "fast-average-color";

export default function useThemeFromImage(imgRef) {
  useEffect(() => {
    if (!imgRef?.current) return;

    const img = imgRef.current;
    const fac = new FastAverageColor();

    const extractTheme = async () => {
      try {
        const color = await fac.getColorAsync(img);

        const [r, g, b] = color.value;

        document.documentElement.style.setProperty(
          "--accent",
          `rgb(${r},${g},${b})`,
        );

        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

        if (luminance < 0.5) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      } catch (err) {
        console.warn("Theme extraction failed:", err);
      }
    };

    if (img.complete) {
      extractTheme();
    } else {
      img.addEventListener("load", extractTheme);
    }

    return () => img.removeEventListener("load", extractTheme);
  }, [imgRef]);
}
