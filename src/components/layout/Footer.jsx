import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "./Container";
import { useLanguage } from "../../context/LanguageContext";

export default function Footer() {
  const { isPersian } = useLanguage();
  return (
    <footer className="footer">
      <Container className="footer-main">
        <div>
          <Link to="/" className="brand brand-light">
            <span className="brand-mark">A</span>
            <span>
              AutoHub<small>Motors</small>
            </span>
          </Link>
          <p>
            {isPersian ? "خودروهایی با دقت انتخاب‌شده." : "Thoughtfully selected vehicles."}
            <br />{isPersian ? "راهی بهتر برای یافتن همراه بعدی شما." : "A better way to find your next drive."}
          </p>
          <div className="socials"><a href="#instagram" aria-label="Instagram">ig</a><a href="#facebook" aria-label="Facebook">f</a><a href="#youtube" aria-label="YouTube">▶</a></div>
        </div>
        <div>
          <h4>{isPersian ? "بیشتر ببینید" : "Explore"}</h4>
          <Link to="/cars">{isPersian ? "خودروهای ما" : "Our inventory"}</Link>
          <Link to="/about">{isPersian ? "درباره اتوهاب" : "About AutoHub"}</Link>
          <Link to="/contact">{isPersian ? "بازدید از نمایشگاه" : "Visit our showroom"}</Link>
        </div>
        <div>
          <h4>{isPersian ? "ارتباط با ما" : "Get in touch"}</h4>
          <p>
            <Phone size={15} /> +254 700 000 000{" "}
            <small className="demo-tag">{isPersian ? "نمونه" : "DEMO"}</small>
          </p>
          <p><Mail size={15} /> hello@autohub.example</p>
          <p><MapPin size={15} /> {isPersian ? "موقعیت نمایشی نمایشگاه" : "Showroom location demo"}</p>
        </div>
        <div className="footer-note">
          <span>{isPersian ? "استاندارد اتوهاب" : "THE AUTOHUB STANDARD"}</span>
          <h3>{isPersian ? <>خودروهای خوب.<br />آدم‌های خوب.<br /><i>سفرهای به‌یادماندنی.</i></> : <>Good cars.<br />Good people.<br /><i>Great journeys.</i></>}</h3>
        </div>
      </Container>
      <Container className="footer-bottom">
        <span>{isPersian ? "© ۲۰۲۶ اتوهاب موتورز | نسخه نمایشی" : "Copyright 2026 AutoHub Motors | Frontend demonstration"}</span>
        <span>{isPersian ? "آگهی زنده یا اطلاعات مشتری به سامانه متصل نیست." : "No live listings or customer data connected."}</span>
      </Container>
    </footer>
  );
}
