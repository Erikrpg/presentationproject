import { useState } from "react";
import { ChevronDown, Instagram, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { faqItems } from "../data/faq";

const contactMethods = [
  { icon: Mail, label: "ელფოსტა", value: "hello@hextech.ge", href: "mailto:hello@hextech.ge" },
  { icon: Phone, label: "ცხელი ხაზი", value: "+995 555 00 00 00", href: "tel:+995555000000" },
  { icon: MessageCircle, label: "WhatsApp", value: "მოგვწერე WhatsApp-ზე", href: "https://wa.me/995555000000" },
  { icon: MessageCircle, label: "Viber", value: "მოგვწერე Viber-ზე", href: "viber://chat?number=%2B995555000000" },
  { icon: Send, label: "Telegram", value: "მოგვწერე Telegram-ზე", href: "https://t.me/" },
  { icon: Instagram, label: "Instagram", value: "@hextech", href: "https://instagram.com/" },
];

export default function ContactPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <section className="page-hero">
        <div className="container"><span className="eyebrow">WE'RE HERE TO HELP</span><h1>მოდი, <span>ვისაუბროთ.</span></h1><p>გაქვს კითხვა ან გჭირდება დახმარება? ჩვენი გუნდი მზად არის დაგეხმაროს.</p></div>
      </section>

      <section className="section contact-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">CONTACT DETAILS</span><h2>დაგვიკავშირდი <span>შენთვის მოსახერხებლად.</span></h2></div></div>
          <div className="contact-grid">
            {contactMethods.map(({ icon: Icon, label, value, href }) => (
              <a className="contact-card" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" key={label}>
                <span className="contact-icon"><Icon size={21} /></span><span className="contact-label">{label}</span><strong>{value}</strong>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-layout">
          <div className="faq-intro"><span className="eyebrow">FAQ</span><h2>ხშირად დასმული <span>კითხვები.</span></h2><p>აქ იპოვი პასუხებს HexTech-ის სერვისთან დაკავშირებულ ყველაზე გავრცელებულ კითხვებზე.</p></div>
          <div className="faq-list">
            {faqItems.map((item, index) => (
              <article className={`faq-item ${openIndex === index ? "faq-open" : ""}`} key={item.question}>
                <button className="faq-question" onClick={() => setOpenIndex(openIndex === index ? -1 : index)} aria-expanded={openIndex === index}>
                  <span>{item.question}</span><ChevronDown size={19} />
                </button>
                {openIndex === index && <p className="faq-answer">{item.answer}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section support-section">
        <div className="container support-box">
          <div><span className="eyebrow">NEED MORE HELP?</span><h2>ვერ იპოვე სასურველი პასუხი?</h2><p>თუ დამატებითი კითხვა გაქვს, დაუკავშირდი მხარდაჭერის გუნდს.</p></div>
          <a className="button" href="mailto:hello@hextech.ge">მოგვწერე <Mail size={17} /></a>
        </div>
      </section>
    </>
  );
}
