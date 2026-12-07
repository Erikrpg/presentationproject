import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { stationModels } from "../data/stations";

export default function StationSlider() {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (!sliderRef.current) return;
    sliderRef.current.scrollBy({ left: direction * 330, behavior: "smooth" });
  };

  return (
    <div className="station-slider-wrap">
      <div className="slider-controls">
        <button className="icon-button" onClick={() => scroll(-1)} aria-label="წინა სადგური"><ChevronLeft /></button>
        <button className="icon-button" onClick={() => scroll(1)} aria-label="შემდეგი სადგური"><ChevronRight /></button>
      </div>
      <div className="station-slider" ref={sliderRef}>
        {stationModels.map((station) => (
          <article className="station-model-card" key={station.name}>
            <img src={station.image} alt={`${station.name} ტიპის სადგური`} />
            <div className="station-model-copy">
              <span className="eyebrow">{station.name} STATION</span>
              <h3>{station.name}</h3>
              <p>{station.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
