import { ArrowDown, ArrowRight, Check, QrCode, Smartphone, BatteryCharging } from "lucide-react";
import { Link } from "react-router-dom";
import StationSlider from "../../../components/StationSlider";

const steps = [
  { icon: Smartphone, number: "01", title: "გახსენი აპლიკაცია", text: "იპოვე შენთან ახლოს მდებარე HexTech-ის სადგური." },
  { icon: QrCode, number: "02", title: "დაასკანერე QR კოდი", text: "დაასკანერე სადგურზე განთავსებული QR კოდი." },
  { icon: BatteryCharging, number: "03", title: "აიღე Powerbank", text: "აიღე დამუხტული Powerbank და განაგრძე გზა." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow"><span className="eyebrow-dot" /> POWER YOUR EVERYDAY</span>
            <h1>ენერგია ყოველთვის <span>შენთან.</span></h1>
            <p className="hero-description">
              აღარ ეძებო თავისუფალი როზეტი. იქირავე Powerbank რამდენიმე წამში და იყავი კავშირზე, სადაც არ უნდა იყო.
            </p>
            <div className="hero-actions">
              <Link to="/partners" className="button">გახდი ჩვენი პარტნიორი <ArrowRight size={17} /></Link>
              <a href="#how-it-works" className="text-link">როგორ მუშაობს? <ArrowDown size={16} /></a>
            </div>
            <div className="hero-note"><span className="note-line" /> მარტივი. სწრაფი. მოსახერხებელი.</div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-frame">
              <img src="https://images.unsplash.com/photo-1609592806596-b43bada0f2c6?auto=format&fit=crop&w=1100&q=90" alt="თანამედროვე დამტენი სადგური" />
              <div className="floating-label"><span className="status-dot" /> მზად არის გამოსაყენებლად</div>
            </div>
            <div className="hero-side-caption">HEXTECH / 001</div>
          </div>
        </div>
        <div className="container hero-bottom-line"><span>01 / 04</span><span>POWERBANK SHARING SERVICE</span></div>
      </section>

      <section className="section section-intro">
        <div className="container intro-grid">
          <div>
            <span className="eyebrow">WHAT IS HEXTECH</span>
            <h2>დამუხტვა, რომელიც <span>შენს რიტმს</span> მიჰყვება.</h2>
          </div>
          <div className="intro-copy">
            <p>HexTech არის Powerbank-ის გაზიარებისა და გაქირავების სერვისი. ჩვენი სადგურები განთავსდება კაფეებში, რესტორნებში, სავაჭრო ცენტრებში და სხვა პოპულარულ სივრცეებში.</p>
            <p>აიღე დამტენი ერთ ლოკაციაზე და დააბრუნე HexTech-ის ნებისმიერ ხელმისაწვდომ სადგურზე.</p>
          </div>
        </div>
      </section>

      <section className="section how-section" id="how-it-works">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow">HOW IT WORKS</span><h2>სამი ნაბიჯი. <span>სრული ენერგია.</span></h2></div>
            <p>Powerbank-ის დაქირავება მარტივია — ყველაფერი აპლიკაციით და QR კოდის დასკანერებით იწყება.</p>
          </div>
          <div className="how-grid">
            <div className="how-image">
              <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=85" alt="სმარტფონი ხელში" />
              <div className="qr-card"><QrCode size={35} /><span>SCAN & GO</span></div>
            </div>
            <div className="steps-list">
              {steps.map(({ icon: Icon, number, title, text }) => (
                <article className="step-item" key={number}>
                  <div className="step-icon"><Icon size={22} /></div>
                  <div className="step-copy"><span className="step-number">{number}</span><h3>{title}</h3><p>{text}</p></div>
                  <Check className="step-check" size={18} />
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section stations-section">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow">OUR STATIONS</span><h2>შეარჩიე შენთვის <span>შესაფერისი.</span></h2></div>
            <p>სხვადასხვა ზომისა და ტევადობის სადგურები, რომლებიც მარტივად ერგება ნებისმიერ სივრცეს.</p>
          </div>
          <StationSlider />
        </div>
      </section>

      <section className="partner-cta-section">
        <div className="container partner-cta">
          <div><span className="eyebrow">LET'S WORK TOGETHER</span><h2>გახდი ჩვენი <span>პარტნიორი.</span></h2><p>შესთავაზე სტუმრებს დამატებითი კომფორტი და შექმენი ახალი შესაძლებლობა შენი ბიზნესისთვის.</p></div>
          <Link to="/partners" className="button button-light">გახდი ჩვენი პარტნიორი <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
