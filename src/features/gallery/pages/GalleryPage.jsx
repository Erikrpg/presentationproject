import { useState } from "react";
import { X } from "lucide-react";
import { stations } from "../../../data/stations";

export default function GalleryPage() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <section className="page-hero">
        <div className="container"><span className="eyebrow">HEXTECH IN THE CITY</span><h1>ენერგია ყველა <span>სივრცეში.</span></h1><p>დაათვალიერე სივრცეები, სადაც HexTech-ის სადგურებს შეხვდები.</p></div>
      </section>
      <section className="section gallery-section">
        <div className="container">
          <div className="gallery-topline"><span className="eyebrow">STATION GALLERY</span><span>{String(stations.length).padStart(2, "0")} LOCATIONS</span></div>
          <div className="gallery-grid">
            {stations.map((station, index) => (
              <button className={`gallery-card gallery-card-${index + 1}`} key={station.id} onClick={() => setSelected(station)}>
                <img src={station.image} alt={`${station.name} — სადგურის ლოკაცია`} />
                <span className="gallery-overlay"><span className="gallery-location">{station.area}</span><strong>{station.name}</strong><span className="gallery-view">ფოტოს ნახვა ↗</span></span>
              </button>
            ))}
          </div>
        </div>
      </section>
      {selected && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.name} onClick={() => setSelected(null)}>
          <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="დახურვა"><X /></button>
          <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
            <img src={selected.image} alt={selected.name} />
            <div><span className="eyebrow">{selected.area}</span><h2>{selected.name}</h2><p>სადემონსტრაციო გალერეის ლოკაცია</p></div>
          </div>
        </div>
      )}
    </>
  );
}
