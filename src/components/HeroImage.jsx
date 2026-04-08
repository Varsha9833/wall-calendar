import { useRef } from "react";
import useThemeFromImage from "../hooks/useThemeFromImage";
import { monthImages } from "../utils/monthImages";
import { festivals } from "../utils/festivals";

export default function HeroImage({ month, selectedDate }) {
  const imgRef = useRef();

  const festival = festivals[selectedDate?.format("YYYY-MM-DD")];

  const image = festival?.image || monthImages[month.month()];

  useThemeFromImage(imgRef);

  return (
    <div className="relative h-[240px]">
      <img
        ref={imgRef}
        crossOrigin="anonymous"
        src={image}
        className="w-full h-full object-cover"
      />
      
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-white/60" />

      <div className="absolute bottom-6 left-10">
        <h2 className="text-3xl font-semibold text-slate-800">
          {festival ? festival.name : month.format("MMMM YYYY")}
        </h2>
      </div>
    </div>
  );
}
