import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import { ArrowUpRight, CheckCircle2, TrendingUp, Users, Wallet } from "lucide-react";
import PartnerForm from "../components/PartnerForm";

const locations = [
  { name: "ვაკის პარკის მიმდებარედ", position: [41.7088, 44.7660] },
  { name: "რუსთაველის გამზირი", position: [41.7007, 44.7936] },
  { name: "ფაბრიკა", position: [41.7095, 44.8015] },
  { name: "City Mall — საბურთალო", position: [41.7272, 44.7668] },
];

const pinIcon = L.divIcon({
  className: "custom-map-pin",
  html: '<span class="map-pin-dot"></span>',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

const benefits = [
  { icon: Users, title: "მეტი კმაყოფილი სტუმარი", text: "შესთავაზე მომხმარებლებს დამატებითი კომფორტი და გაახანგრძლივე მათთან პოზიტიური გამოცდილება." },
  { icon: TrendingUp, title: "დამატებითი შემოსავლის შესაძლებლობა", text: "პარტნიორობის პირობების მიხედვით მიიღე სარგებელი შენი სივრცის გამოყენებით." },
  { icon: Wallet, title: "მინიმალური საოპერაციო დატვირთვა", text: "სადგურის მონიტორინგსა და ტექნიკურ მხარდაჭერაზე HexTech-ის გუნდი იზრუნებს." },
];

export default function PartnersPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container"><span className="eyebrow">PARTNER WITH HEXTECH</span><h1>ერთად შევქმნათ <span>მეტი შესაძლებლობა.</span></h1><p>შენი სივრცე შეიძლება გახდეს ადგილი, სადაც ადამიანებს ენერგია ყოველთვის ელოდებათ.</p></div>
      </section>

      <section className="section partner-product-section">
        <div className="container product-feature">
          <div className="product-image"><img src="https://images.unsplash.com/photo-1609592806596-b43bada0f2c6?auto=format&fit=crop&w=1100&q=90" alt="HexTech-ის ტიპის Powerbank სადგური" /></div>
          <div className="product-copy"><span className="eyebrow">MEET THE STATION</span><h2>მარტივი სერვისი. <span>ჭკვიანი გადაწყვეტა.</span></h2><p>HexTech-ის სადგური მომხმარებლებს საშუალებას აძლევს, რამდენიმე წამში იქირაონ პორტატული დამტენი QR კოდის საშუალებით. კომპაქტური დიზაინი მარტივად თავსდება სხვადასხვა ტიპის ობიექტში.</p><ul className="check-list"><li><CheckCircle2 /> მარტივი გამოყენება QR კოდით</li><li><CheckCircle2 /> თანამედროვე და კომპაქტური დიზაინი</li><li><CheckCircle2 /> ტექნიკური მხარდაჭერა ჩვენი გუნდისგან</li></ul></div>
        </div>
      </section>

      <section className="section partner-locations-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">OUR NETWORK</span><h2>HexTech შენს <span>ახლოს.</span></h2></div><p>სადგურების განთავსება შესაძლებელია ისეთ სივრცეებში, სადაც ადამიანებს დამუხტვა ყველაზე მეტად სჭირდებათ.</p></div>
          <div className="map-layout">
            <div className="map-card"><MapContainer center={[41.7151, 44.8271]} zoom={12} scrollWheelZoom={false} className="leaflet-map"><TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />{locations.map((location) => <Marker key={location.name} position={location.position} icon={pinIcon}><Popup>{location.name}<br />სადემონსტრაციო ლოკაცია</Popup></Marker>)}</MapContainer></div>
            <div className="location-list"><span className="eyebrow">SAMPLE LOCATIONS</span>{locations.map((location, index) => <div className="location-item" key={location.name}><span>0{index + 1}</span><strong>{location.name}</strong><ArrowUpRight size={16} /></div>)}<p className="map-disclaimer">რუკაზე დატანილი წერტილები სადემონსტრაციოა და არ წარმოადგენს რეალური სადგურების მისამართებს.</p></div>
          </div>
        </div>
      </section>

      <section className="section benefits-section">
        <div className="container"><div className="section-heading"><div><span className="eyebrow">WHY HEXTECH</span><h2>რატომ ღირს <span>პარტნიორობა?</span></h2></div></div><div className="benefit-grid">{benefits.map(({ icon: Icon, title, text }) => <article className="benefit-card" key={title}><span className="benefit-icon"><Icon size={23} /></span><h3>{title}</h3><p>{text}</p></article>)}</div></div>
      </section>

      <section className="section form-section" id="partner-form">
        <div className="container form-layout">
          <div className="form-intro"><span className="eyebrow">START A PARTNERSHIP</span><h2>მზად ხარ <span>დასაწყებად?</span></h2><p>შეავსე მოკლე ფორმა და ჩვენი პარტნიორობის გუნდი დაგიკავშირდება თანამშრომლობის დეტალების გასაზიარებლად.</p><div className="form-contact"><span>დამატებითი კითხვებისთვის</span><a href="mailto:hello@hextech.ge">hello@hextech.ge</a></div></div>
          <PartnerForm />
        </div>
      </section>
    </>
  );
}
