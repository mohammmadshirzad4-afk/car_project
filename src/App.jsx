import { useState } from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  SlidersHorizontal,
  ShieldCheck,
  Award,
  Headphones,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Plus,
  Pencil,
  Trash2,
  CarFront,
  MessageSquare,
  Upload,
  Eye,
  Check,
  TrendingUp,
  Users,
  Clock3,
} from "lucide-react";
import VehicleGallery from "./components/vehicles/VehicleGallery";
import VehicleGrid from "./components/vehicles/VehicleGrid";
import VehicleFilters from "./components/vehicles/VehicleFilters";
import SectionTitle from "./components/common/SectionTitle";
import DashboardLayout from "./layouts/AdminLayout";
import VehicleProvider from "./context/VehicleContext";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { useVehicles } from "./hooks/useVehicles";
import AppRoutes from "./routes/AppRoutes";
import NotFound from "./pages/public/NotFound";
import { filterVehicles } from "./utils/filterVehicles";
import { formatPrice, getPriceUSD } from "./utils/formatPrice";
import "./App.css";

const money = formatPrice;
const statuses = ["Available", "Reserved", "Sold", "Hidden"];
const featureLabels = {
  "Premium leather interior": ["روکش چرمی باکیفیت", "Premium leather interior"],
  "Reverse camera": ["دوربین دنده‌عقب", "Reverse camera"],
  "Bluetooth connectivity": ["اتصال بلوتوث", "Bluetooth connectivity"],
  "Climate control": ["تهویه مطبوع", "Climate control"],
  "Parking sensors": ["حسگر پارک", "Parking sensors"],
};
function Home({ vehicles }) {
  const { isPersian } = useLanguage();
  const tx = (fa, en) => (isPersian ? fa : en);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const avail = vehicles.filter((v) => v.status === "Available");
  const featuredModels = ["Corolla", "Prius", "Camry", "Land Cruiser", "Prado"];
  const popularToyota = avail.filter((v) => v.brand === "Toyota" && featuredModels.some((model) => v.model.includes(model)));
  return (
    <>
      <section className="hero">
        <div className="hero-bg" />
        <div className="wrap hero-content">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light">
              <span className="eyebrow-line" /> {tx("راهی بهتر برای خرید", "A BETTER WAY TO BUY")}
            </span>
            <h1>
              {tx("خودروی", "Find your")}
              <br />
              <em>{tx("ایده‌آلتان را پیدا کنید.", "perfect drive.")}</em>
            </h1>
            <p>
              {tx("خودروهای خاص و با دقت انتخاب‌شده.", "Exceptional vehicles, carefully chosen.")}
              <br />{tx("انتخابی مطمئن برای همراه بعدی شما.", "A considered approach to your next car.")}
            </p>
            <div className="hero-actions">
              <Link to="/cars" className="button button-gold">
                {tx("دیدن خودروها", "Explore our cars")} <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="button button-outline">
                {tx("با اتوهاب آشنا شوید", "Discover AutoHub")}
              </Link>
            </div>
          </div>
          <div className="hero-caption">
            <span>01 / 03</span>
            <span className="caption-line" />
            <span>{tx("مجموعه خودروها", "THE COLLECTION")}</span>
          </div>
        </div>
        <div className="hero-bottom">
          <div className="wrap hero-stat">
            <span>{tx("با دقت انتخاب‌شده", "CURATED WITH CARE")}</span>
            <span>{tx("خودروهای کارکرده، با نگاهی تازه", "PRE-OWNED, REIMAGINED")}</span>
            <span>
              {tx("مسیر تازه شما از اینجا آغاز می‌شود", "YOUR NEXT CHAPTER STARTS HERE")} <ArrowRight size={14} />
            </span>
          </div>
        </div>
      </section>
      <section className="search-strip">
        <form
          className="wrap search-form"
          onSubmit={(e) => {
            e.preventDefault();
            navigate(`/cars?q=${encodeURIComponent(search)}`);
          }}
        >
          <div className="search-label">
            <Search size={19} />
            <div>
              <strong>{tx("خودروی بعدی‌تان را پیدا کنید", "Find your next car")}</strong>
              <small>{tx("در مجموعه منتخب ما جست‌وجو کنید", "Browse our curated collection")}</small>
            </div>
          </div>
          <label className="search-input">
            <span>{tx("برند یا مدل", "Make or model")}</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={tx("مثلاً BMW X5", "e.g. BMW X5")}
            />
          </label>
          <label className="search-input">
            <span>{tx("بودجه", "Budget")}</span>
            <select
              onChange={(e) => navigate(`/cars?max=${e.target.value}`)}
              defaultValue=""
            >
              <option value="">{tx("هر بودجه‌ای", "Any budget")}</option>
              <option value="10000">{tx("کمتر از ۱۰٬۰۰۰ دلار", "Under $10,000")}</option>
              <option value="20000">{tx("کمتر از ۲۰٬۰۰۰ دلار", "Under $20,000")}</option>
              <option value="40000">{tx("کمتر از ۴۰٬۰۰۰ دلار", "Under $40,000")}</option>
            </select>
          </label>
          <button className="button button-dark search-submit">
            {tx("جست‌وجوی خودرو", "Search cars")} <ArrowRight size={16} />
          </button>
        </form>
      </section>
      <section className="section wrap featured">
        <SectionTitle
          eyebrow={tx("مجموعه خودروها", "THE COLLECTION")}
          title={tx("با دقت انتخاب شده‌اند؛ آماده حرکت.", "Considered. And ready.")}
          link={tx("مشاهده همه خودروها", "View all vehicles")}
        />
        <VehicleGrid vehicles={(popularToyota.length ? popularToyota : avail).slice(0, 3)} />
      </section>
      <section className="section wrap latest">
        <SectionTitle
          eyebrow={tx("تازه‌واردهای مجموعه", "FRESH TO THE COLLECTION")}
          title={tx("به‌تازگی رسیده‌اند.", "Just arrived.")}
          link={tx("دیدن مجموعه", "Browse the collection")}
        />
        <VehicleGrid vehicles={avail.slice(-3).reverse()} />
      </section>
      <section className="editorial">
        <div className="editorial-photo" />
        <div className="editorial-copy">
          <span className="eyebrow">{tx("تفاوت اتوهاب", "THE AUTOHUB DIFFERENCE")}</span>
          <h2>
            {tx("کمی دقت بیشتر", "A little more")}
            <br />
            {tx("و انتخابی سنجیده", "thought goes")}
            <br />
            <em>{tx("تفاوت بزرگی می‌سازد.", "a long way.")}</em>
          </h2>
          <p>
            {tx("هر خودرو بر اساس کیفیت، پیشینه و حس رانندگی انتخاب شده است. با راهنمایی تیم ما، خودروی مناسب خودتان را با اطمینان پیدا کنید.", "Every car in our collection is selected for its quality, history and the feeling it gives you behind the wheel. No guesswork. Just the right car, and the people to help you find it.")}
          </p>
          <Link className="text-link" to="/about">
            {tx("بیشتر با ما آشنا شوید", "Get to know us")} <ArrowRight size={16} />
          </Link>
          <div className="editorial-number">
            {tx("۰۱", "01")} <span>-</span> {tx("تجربه‌ای شخصی‌تر", "A MORE PERSONAL EXPERIENCE")}
          </div>
        </div>
      </section>
      <section className="section wrap">
        <SectionTitle eyebrow={tx("چرا اتوهاب؟", "WHY AUTOHUB")} title={tx("آرامش خاطر، همراه هر انتخاب.", "Confidence comes standard.")}
        />
        <div className="benefits">
          <div>
            <span className="benefit-icon">
              <ShieldCheck />
            </span>
            <h3>{tx("با دقت انتخاب شده", "Selected with care")}</h3>
            <p>
              {tx("پیش از ورود به مجموعه، هر خودرو بر اساس معیارهای ما بررسی می‌شود.", "Each vehicle is checked against our standards before it joins the collection.")}
            </p>
          </div>
          <div>
            <span className="benefit-icon">
              <Award />
            </span>
            <h3>{tx("کیفیت، سنجیده‌شده", "Quality, considered")}</h3>
            <p>
              {tx("اطلاعات شفاف و پیشینه روشن خودرو به انتخاب مطمئن شما کمک می‌کند.", "Clear vehicle histories and honest details help you decide with confidence.")}
            </p>
          </div>
          <div>
            <span className="benefit-icon">
              <Headphones />
            </span>
            <h3>{tx("همراهانی شنوا", "People who listen")}</h3>
            <p>
              {tx("از نخستین گفت‌وگو تا اولین رانندگی، همراه شما هستیم.", "Personal guidance, from the first conversation to your first drive.")}
            </p>
          </div>
        </div>
      </section>
      <section className="stats-band">
        <div className="wrap stats-grid">
          <div><strong>{vehicles.length}</strong><span>{tx("خودرو در مجموعه", "DEMO VEHICLES")}</span></div>
          <div><strong>{new Set(vehicles.map((vehicle) => vehicle.brand)).size}</strong><span>{tx("برند متفاوت", "BRANDS IN THE COLLECTION")}</span></div>
          <div><strong>{avail.length}</strong><span>{tx("آماده بازدید", "AVAILABLE TO VIEW")}</span></div>
          <div><strong>{tx("۱:۱", "1:1")}</strong><span>{tx("راهنمایی شخصی", "PERSONAL GUIDANCE")}</span></div>
        </div>
      </section>
      <section className="testimonial">
        <div className="wrap testimonial-inner">
          <span className="eyebrow eyebrow-light">
            {tx("روایتی از مشتریان ما", "A NOTE FROM OUR COMMUNITY")}
          </span>
          <div className="quote-mark">&#8220;</div>
          <blockquote>
            {tx("از همان بازدید اول، همه‌چیز سنجیده و دقیق بود. کمک کردند خودرویی پیدا کنیم که انگار برای خانواده ما ساخته شده است.", "From the first visit, everything felt considered. They helped us find a car that feels like it was made for our family.")}
          </blockquote>
          <div className="quote-credit">
            <span className="avatar">MW</span>
            <div>
              <strong>{tx("خانواده موانگی", "THE MWANGI FAMILY")}</strong>
              <small>{tx("مشتریان اتوهاب", "AutoHub customers")}</small>
            </div>
            <span className="quote-stars">5 STARS</span>
          </div>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
function ContactBanner() {
  const { isPersian } = useLanguage();
  return (
    <section className="contact-banner">
      <div className="wrap contact-banner-in">
        <div>
            <span className="eyebrow">{isPersian ? "فصل تازه شما" : "YOUR NEXT CHAPTER"}</span>
          <h2>
            {isPersian ? "با هم پیدا کنیم" : "Shall we find"}
            <br />
            <em>{isPersian ? "خودروی شما را؟" : "your car?"}</em>
          </h2>
        </div>
        <Link to="/contact" className="button button-dark">
          {isPersian ? "با ما صحبت کنید" : "Let's talk"} <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
function Cars({ vehicles }) {
  const { isPersian, currency, setCurrency } = useLanguage();
  const tx = (fa, en) => (isPersian ? fa : en);
  const params = new URLSearchParams(location.search);
  const [filters, setFilters] = useState({
    q: params.get("q") || "",
    brand: "",
    model: "",
    fuel: "",
    transmission: "",
    condition: "",
    min: "",
    max: params.get("max") || "",
    yearFrom: "",
    yearTo: "",
    bodyType: "",
    location: "",
    sort: "newest",
  });
  const [show, setShow] = useState(false);
  const update = (k, v) => setFilters((f) => ({ ...f, [k]: v }));
  const filtered = filterVehicles(vehicles, filters);
  const clear = () =>
    setFilters({
      q: "",
      brand: "",
    model: "",
    fuel: "",
      transmission: "",
      condition: "",
      min: "",
      max: "",
      yearFrom: "",
    yearTo: "",
    bodyType: "",
    location: "",
    sort: "newest",
    });
  return (
    <main className="page">
      <div className="page-hero">
        <div className="wrap">
          <span className="eyebrow eyebrow-light">{tx("مجموعه اتوهاب", "THE AUTOHUB COLLECTION")}</span>
          <h1>
            {tx("خودروهایی با", "Cars with")}
            <br />
            <em>{tx("ارزشی فراتر.", "more to offer.")}</em>
          </h1>
          <p>{tx("انتخابی سنجیده، آماده برای مسیر بعدی شما.", "A considered selection, ready for what comes next.")}</p>
        </div>
      </div>
      <div className="wrap inventory">
        <div className="inventory-top">
          <div>
            <span className="eyebrow">{tx("فهرست خودروها", "OUR INVENTORY")}</span>
            <h2>{tx("خودروی بعدی‌تان را پیدا کنید", "Find your next car")}</h2>
          </div>
          <label className="currency-select">
            <span>{tx("\u0627\u0631\u0632 \u0646\u0645\u0627\u06cc\u0634", "Display currency")}</span>
            <select value={currency} onChange={(event) => setCurrency(event.target.value)}>
              <option value="USD">USD</option><option value="AFN">AFN</option>
            </select>
          </label>
          <button
            className="button button-outline-dark filter-toggle"
            onClick={() => setShow(!show)}
          >
            <SlidersHorizontal size={16} /> {tx("فیلترها", "Filters")}
          </button>
        </div>
        <div className="inventory-tools">
          <label className="inventory-search">
            <Search size={17} />
            <input
              placeholder={tx("جست‌وجوی برند یا مدل", "Search make or model")}
              value={filters.q}
              onChange={(e) => update("q", e.target.value)}
            />
          </label>
          <label className="sort-select">
            <span>{tx("مرتب‌سازی", "Sort by")}</span>
            <select
              value={filters.sort}
              onChange={(e) => update("sort", e.target.value)}
            >
              <option value="newest">{tx("جدیدترین", "Newest first")}</option>
              <option value="price-low">{tx("قیمت: از کم به زیاد", "Price: low to high")}</option>
              <option value="price-high">{tx("قیمت: از زیاد به کم", "Price: high to low")}</option>
            </select>
          </label>
        </div>
        <VehicleFilters
          filters={filters}
          brands={[...new Set(vehicles.map((vehicle) => vehicle.brand))].sort()}
          models={[...new Set(vehicles.map((vehicle) => vehicle.model))].sort()}
          locations={[...new Set(vehicles.map((vehicle) => vehicle.location || "Kabul"))].sort()}
          onChange={update}
          onClear={clear}
          open={show}
        />
        <div className="results-line">
          <span>{filtered.length.toLocaleString(isPersian ? "fa-IR" : "en-US")} {tx("خودرو موجود", "vehicles listed")}</span>
          <span>{tx("\u0642\u06cc\u0645\u062a\u200c\u0647\u0627 \u0646\u0645\u0648\u0646\u0647 \u0647\u0633\u062a\u0646\u062f\u061b \u062a\u0628\u062f\u06cc\u0644 \u0628\u0647 \u0627\u0641\u063a\u0627\u0646\u06cc \u062a\u0642\u0631\u06cc\u0628\u06cc \u0627\u0633\u062a", "Demo prices; AFN conversion is approximate")}</span>
        </div>
        {filtered.length ? (
          <VehicleGrid vehicles={filtered} />
        ) : (
          <div className="empty-state">
            <Search size={30} />
            <h3>{tx("خودرویی پیدا نشد", "No cars found")}</h3>
            <p>{tx("عبارت جست‌وجو یا فیلترها را تغییر دهید.", "Try changing your search or filters.")}</p>
            <button className="button button-dark" onClick={clear}>
              {tx("پاک کردن فیلترها", "Clear all filters")}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
function Details({ vehicles }) {
  const { isPersian, currency } = useLanguage();
  const tx = (fa, en) => (isPersian ? fa : en);
  const { id } = useParams();
  const car = vehicles.find((v) => v.id === id);
  if (!car)
    return (
      <main className="empty-state detail-missing">
        <h2>{tx("خودرو پیدا نشد", "Vehicle not found")}</h2>
        <Link className="button button-dark" to="/cars">
          {tx("بازگشت به فهرست خودروها", "Back to inventory")}
        </Link>
      </main>
    );
  return (
    <main className="wrap detail-page">
      <div className="breadcrumbs">
        <Link to="/">{tx("خانه", "Home")}</Link>
        <ChevronRight size={14} />
        <Link to="/cars">{tx("خودروها", "Inventory")}</Link>
        <ChevronRight size={14} />
        <span>
          {car.brand} {car.model}
        </span>
      </div>
      <div className="detail-layout">
        <div>
          <VehicleGallery vehicle={car} />
          <div className="detail-description">
            <span className="eyebrow">{tx("جزئیات خودرو", "THE DETAILS")}</span>
            <h2>{tx("با دقت انتخاب شده است.", "Beautifully considered.")}</h2>
            <p>{tx(car.descriptionFa || car.description, car.description || `A carefully selected ${car.year} ${car.brand} ${car.model}, inspected for comfort, dependable performance and condition. Ready for its next owner.`)}</p>
            <h3>{tx("امکانات و ویژگی‌ها", "Features & highlights")}</h3>
            <div className="feature-list">
              {car.features?.map((f) => (
                <span key={f}>
                  <Check size={14} />
                  {featureLabels[f]?.[isPersian ? 0 : 1] || f}
                </span>
              ))}
            </div>
          </div>
        </div>
        <aside className="detail-aside">
          <span className="eyebrow">
            {car.brand} - {car.year}
          </span>
          <h1>{car.model}</h1>
          <div className="detail-price">{money(getPriceUSD(car), currency, isPersian ? "fa-IR" : "en-US")}</div>
          <p className="detail-note">{tx("برای اطلاعات بیشتر با تیم ما صحبت کنید.", "Talk with our team about this vehicle.")}</p>
          <Link to="/contact" className="button button-dark button-wide">
            {tx("درباره این خودرو سؤال کنید", "Enquire about this car")} <ArrowRight size={16} />
          </Link>
          <a
            className="button button-whatsapp button-wide"
            href="https://wa.me/254700000000"
            target="_blank"
            rel="noreferrer"
          >
            {tx("گفت‌وگو در واتساپ", "Chat on WhatsApp")} <ArrowUpRight size={16} />
          </a>
          <div className="spec-grid">
            {[
              [tx("سال ساخت", "Year"), Number(car.year).toLocaleString(isPersian ? "fa-IR" : "en-US")],
              [tx("کارکرد", "Mileage"), `${Number(car.mileage).toLocaleString(isPersian ? "fa-IR" : "en-US")} ${tx("کیلومتر", "km")}`],
              [tx("سوخت", "Fuel"), isPersian ? ({ Petrol: "بنزینی", Diesel: "دیزلی", Hybrid: "هیبریدی", Electric: "برقی" })[car.fuel] || car.fuel : car.fuel],
              [tx("گیربکس", "Transmission"), isPersian ? ({ Automatic: "اتوماتیک", Manual: "دستی" })[car.transmission] || car.transmission : car.transmission],
              [tx("وضعیت", "Condition"), isPersian ? (car.condition === "Used" ? "کارکرده" : car.condition === "New" ? "نو" : car.condition) : car.condition],
              [tx("رنگ بدنه", "Exterior"), car.color],
              [tx("موتور", "Engine"), car.engine],
              [tx("\u0646\u0648\u0639 \u0628\u062f\u0646\u0647", "Body type"), car.bodyType],
              [tx("\u0645\u0648\u0642\u0639\u06cc\u062a", "Location"), car.location || "Kabul"],
              [tx("\u0641\u0631\u0645\u0627\u0646", "Steering"), car.steering || "Left-hand drive"],
              [tx("سیستم انتقال نیرو", "Drive"), isPersian && car.drive === "All wheel drive" ? "چهارچرخ محرک" : car.drive],
            ].map(([k, v]) => (
              <div key={k}>
                <small>{k}</small>
                <strong>{v}</strong>
              </div>
            ))}
          </div>
          <div className="detail-demo">
            {tx("\u0642\u06cc\u0645\u062a \u0648 \u0645\u0634\u062e\u0635\u0627\u062a \u0641\u0642\u0637 \u0628\u0631\u0627\u06cc \u0646\u0645\u0627\u06cc\u0634 \u0647\u0633\u062a\u0646\u062f\u061b \u067e\u06cc\u0634 \u0627\u0632 \u062e\u0631\u06cc\u062f \u0628\u0631\u0631\u0633\u06cc \u06a9\u0646\u06cc\u062f.", "Demo vehicle listing. Availability and specifications are for illustration.")}
          </div>
        </aside>
      </div>
      <section className="section related">
        <SectionTitle
          eyebrow={tx("شاید این‌ها را هم بپسندید", "YOU MAY ALSO LIKE")}
          title={tx("خودروهای بیشتر از مجموعه", "More from the collection")}
          link={tx("مشاهده همه خودروها", "View all cars")}
        />
        <VehicleGrid
          vehicles={vehicles
            .filter((vehicle) => vehicle.id !== car.id && vehicle.status === "Available")
            .slice(0, 3)}
        />
      </section>
    </main>
  );
}
function About() {
  const { isPersian } = useLanguage();
  const tx = (fa, en) => (isPersian ? fa : en);
  return (
    <main>
      <div className="page-hero about-hero">
        <div className="wrap">
          <span className="eyebrow eyebrow-light">
            {tx("نمایشگاهی با رویکردی شخصی‌تر", "A MORE PERSONAL SHOWROOM")}
          </span>
          <h1>
            {tx("خودروهایی که", "Cars, chosen")}
            <br />
            <em>{tx("سنجیده انتخاب می‌شوند.", "with intention.")}</em>
          </h1>
          <p>
            {tx("باور داریم پیدا کردن خودروی بعدی باید به‌اندازه رانندگی با آن لذت‌بخش باشد.", "We believe finding your next car should feel as good as driving it.")}
          </p>
        </div>
      </div>
      <section className="about-intro wrap">
        <span className="eyebrow">{tx("داستان ما", "OUR STORY")}</span>
        <h2>
          {tx("مجموعه‌ای سنجیده.", "A considered collection.")}
          <br />
          <em>{tx("نگاهی انسانی.", "A human approach.")}</em>
        </h2>
        <p>
          {tx("اتوهاب موتورز نمایشگاهی متفاوت، شفاف و همراه رانندگان است. خودروهای برجسته را کنار تیمی گرد آورده‌ایم که برای شناخت نیازهای شما وقت می‌گذارد.", "AutoHub Motors is a thoughtful, transparent showroom built around the people who drive. We bring together standout vehicles and a team that takes the time to understand what matters to you.")}
        </p>
      </section>
      <section className="about-image" />
      <section className="section wrap">
        <div className="mission-grid">
          <div>
            <span className="eyebrow">{tx("مأموریت ما", "OUR MISSION")}</span>
            <h2>
              {tx("هر قدم از مسیر", "Make every journey")}
              <br />
              {tx("خرید را بهتر کنیم.", "to ownership better.")}
            </h2>
            <p>
              {tx("با شفافیت، کیفیت و توجه واقعی در تجربه خرید خودرو؛ گفت‌وگو به گفت‌وگو.", "By bringing clarity, quality and genuine care to the car buying experience, one conversation at a time.")}
            </p>
          </div>
          <div>
            <span className="eyebrow">{tx("چشم‌انداز ما", "OUR VISION")}</span>
            <h2>
              {tx("نمایشگاهی که مردم", "A showroom people")}
              <br />
              {tx("با آن احساس خوبی دارند.", "feel good about.")}
            </h2>
            <p>
              {tx("جایی برای همراهی خودروهای خوب با آدم‌های خوب؛ تا هر مشتری با اطمینان از انتخابش بازگردد.", "A place where good cars meet good people, and every customer leaves feeling confident in their choice.")}
            </p>
          </div>
        </div>
        <div className="about-stats">
          <div>
            <strong>12+</strong>
            <span>{tx("خودروی منتخب", "HAND-PICKED CARS")}</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>{tx("رویکردی شخصی", "PERSONAL APPROACH")}</span>
          </div>
          <div>
            <strong>1:1</strong>
            <span>{tx("همراهی در تمام مسیر", "SUPPORT THROUGHOUT")}</span>
          </div>
        </div>
      </section>
      <ContactBanner />
    </main>
  );
}
function Contact() {
  const { isPersian } = useLanguage();
  const tx = (fa, en) => (isPersian ? fa : en);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <main>
      <div className="page-hero contact-hero">
        <div className="wrap">
          <span className="eyebrow eyebrow-light">
            {tx("برای همراهی شما اینجاییم", "WE ARE HERE TO HELP")}
          </span>
          <h1>
            {tx("بیایید درباره", "Let's talk")}
            <br />
            <em>{tx("خودروی بعدی‌تان صحبت کنیم.", "about your next car.")}</em>
          </h1>
        </div>
      </div>
      <div className="wrap contact-page">
        <div className="contact-info">
          <span className="eyebrow">{tx("با ما در تماس باشید", "GET IN TOUCH")}</span>
          <h2>
            {tx("یک همراه واقعی", "A real person")}
            <br />
            {tx("فقط یک سلام با شما فاصله دارد.", "is just a hello away.")}
          </h2>
          <p>
            {tx("بگویید دنبال چه خودرویی هستید؛ کمک می‌کنیم بهترین انتخاب را پیدا کنید.", "Tell us what you are looking for. We will help you find the right way forward.")}
          </p>
          <div className="contact-detail">
            <Phone />
            <div>
              <small>{tx("تماس با ما - نمایشی", "CALL US - DEMO")}</small>
              <strong>+254 700 000 000</strong>
            </div>
          </div>
          <div className="contact-detail">
            <Mail />
            <div>
              <small>{tx("ایمیل", "EMAIL")}</small>
              <strong>hello@autohub.example</strong>
            </div>
          </div>
          <div className="contact-detail">
            <MapPin />
            <div>
              <small>{tx("نمایشگاه", "SHOWROOM")}</small>
              <strong>{tx("موقعیت نمایشی - نایروبی، کنیا", "Location demo - Nairobi, Kenya")}</strong>
            </div>
          </div>
          <div className="hours">
            <span>{tx("ساعت کاری نمایشگاه", "SHOWROOM HOURS")}</span>
            <p>
              {tx("دوشنبه تا جمعه", "Monday - Friday")} {" "}
              <b>{tx("۹:۰۰ تا ۱۸:۰۰", "9:00 - 18:00")}</b>
            </p>
            <p>
              {tx("شنبه", "Saturday")} <b>{tx("۹:۰۰ تا ۱۶:۰۰", "9:00 - 16:00")}</b>
            </p>
            <p>
              {tx("یکشنبه", "Sunday")} <b>{tx("با هماهنگی قبلی", "By appointment")}</b>
            </p>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <span className="eyebrow">{tx("ارسال درخواست", "SEND AN ENQUIRY")}</span>
          <h2>{tx("چطور می‌توانیم کمک کنیم؟", "How can we help?")}</h2>
          {sent ? (
            <div className="success-state">
              <span>
                <Check />
              </span>
              <h3>{tx(`${form.name} عزیز، سپاسگزاریم.`, `Thank you, ${form.name}.`)}</h3>
              <p>{tx("درخواست نمایشی شما در این صفحه ثبت شد.", "Your demo enquiry has been received on this page.")}</p>
              <button
                type="button"
                className="text-link"
                onClick={() => setSent(false)}
              >
                {tx("ارسال درخواست دیگر", "Send another enquiry")}
              </button>
            </div>
          ) : (
            <>
              <label>
                {tx("نام شما", "Your name")}
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={tx("نام و نام خانوادگی", "Full name")}
                />
              </label>
              <div className="form-row">
                <label>
                  {tx("نشانی ایمیل", "Email address")}
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="you@example.com"
                  />
                </label>
                <label>
                  {tx("شماره تلفن", "Phone number")}
                  <input
                    required
                    type="tel"
                    pattern="[0-9+() -]{7,}"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="+254 ..."
                  />
                </label>
              </div>
              <label>
                {tx("دنبال چه خودرویی هستید؟", "What are you looking for?")}
                <textarea
                  required
                  rows="4"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder={tx("کمی درباره خودروی مورد نظرتان بنویسید", "Tell us a little about the car you have in mind")}
                />
              </label>
              <button className="button button-dark">
                {tx("ارسال درخواست", "Send enquiry")} <ArrowRight size={16} />
              </button>
              <small className="form-demo">
                {tx("این فرم نمایشی است و اطلاعات را ارسال یا ذخیره نمی‌کند.", "Frontend demo only. This form does not send or store customer details.")}
              </small>
            </>
          )}
        </form>
      </div>
      <div className="wrap map-placeholder">
        <div className="map-grid" />
        <div className="map-card">
          <MapPin />
          <div>
            <strong>{tx("موقعیت نمایشی نمایشگاه", "Showroom location demo")}</strong>
            <span>{tx("نایروبی، کنیا - موقعیت نمونه", "Nairobi, Kenya - Demo location")}</span>
          </div>
        </div>
      </div>
    </main>
  );
}
function AdminLayout({ children }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
function AdminOverview({ vehicles }) {
  const available = vehicles.filter((v) => v.status === "Available").length;
  return (
    <>
      <div className="admin-heading">
        <div>
          <span className="eyebrow">OVERVIEW</span>
          <h1>Good morning.</h1>
          <p>
            Here is what is happening at your showroom today.
          </p>
        </div>
        <Link className="button button-dark" to="/admin/add">
          <Plus size={16} /> Add a vehicle
        </Link>
      </div>
      <div className="stat-cards">
        <div>
          <span>
            Total inventory <CarFront />
          </span>
          <strong>{vehicles.length}</strong>
          <small>
            <TrendingUp size={13} /> Demo vehicles
          </small>
        </div>
        <div>
          <span>
            Available <Check />
          </span>
          <strong>{available}</strong>
          <small>Ready to enquire</small>
        </div>
        <div>
          <span>
            Reserved <Clock3 />
          </span>
          <strong>
            {vehicles.filter((v) => v.status === "Reserved").length}
          </strong>
          <small>Awaiting completion</small>
        </div>
        <div>
          <span>
            Sold <Award />
          </span>
          <strong>{vehicles.filter((v) => v.status === "Sold").length}</strong>
          <small>This collection period</small>
        </div>
      </div>
      <div className="admin-panels">
        <section className="admin-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent vehicles</h3>
              <p>Your latest inventory updates</p>
            </div>
            <Link to="/admin/cars">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="admin-vehicle-list">
            {vehicles.slice(0, 5).map((v) => (
              <div key={v.id}>
                <img src={v.image} alt="" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/images/vehicle-placeholder.svg"; }} />
                <div>
                  <strong>
                    {v.brand} {v.model}
                  </strong>
                  <small>
                    {v.year} - {money(getPriceUSD(v), "USD", "en-US")}
                  </small>
                </div>
                <span className={`status status-${v.status.toLowerCase()}`}>
                  {v.status}
                </span>
              </div>
            ))}
          </div>
        </section>
        <section className="admin-panel">
          <div className="panel-heading">
            <div>
              <h3>Inventory status</h3>
              <p>Current vehicle distribution</p>
            </div>
            <CarFront size={19} />
          </div>
          <div className="chart-total">
            <strong>{vehicles.length}</strong>
            <span>vehicles total</span>
          </div>
          <div className="bar-chart">
            {statuses.map((s) => (
              <div key={s}>
                <div className="bar-label">
                  <span>{s}</span>
                  <strong>
                    {vehicles.filter((v) => v.status === s).length}
                  </strong>
                </div>
                <div className="bar-track">
                  <span
                    className={`bar-${s.toLowerCase()}`}
                    style={{
                      width: `${vehicles.length ? (vehicles.filter((v) => v.status === s).length / vehicles.length) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="panel-foot">
            <Users size={16} /> Demo dashboard data
          </div>
        </section>
      </div>
    </>
  );
}
function ManageCars({ vehicles, setVehicles, onlySold = false }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const list = vehicles.filter(
    (v) =>
      (!onlySold || v.status === "Sold") &&
      `${v.brand} ${v.model}`.toLowerCase().includes(q.toLowerCase()) &&
      (!status || v.status === status),
  );
  const change = (id, s) =>
    setVehicles((v) => v.map((c) => (c.id === id ? { ...c, status: s } : c)));
  const del = (id) => {
    if (window.confirm("Delete this vehicle from the demo inventory?"))
      setVehicles((v) => v.filter((c) => c.id !== id));
  };
  return (
    <>
      <div className="admin-heading">
        <div>
          <span className="eyebrow">{onlySold ? "SALES" : "INVENTORY"}</span>
          <h1>{onlySold ? "Sold cars" : "Manage cars"}</h1>
          <p>
            {list.length} vehicle{list.length === 1 ? "" : "s"}{" "}
            {onlySold ? "in sold inventory" : "in your showroom collection"}.
          </p>
        </div>
        {!onlySold && (
          <Link className="button button-dark" to="/admin/add">
            <Plus size={16} /> Add a vehicle
          </Link>
        )}
      </div>
      <div className="table-tools">
        <label className="inventory-search">
          <Search size={16} />
          <input
            placeholder="Search inventory"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {statuses.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>VEHICLE</th>
              <th>PRICE</th>
              <th>YEAR</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {list.map((v) => (
              <tr key={v.id}>
                <td>
                  <div className="table-car">
                    <img src={v.image} alt="" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/images/vehicle-placeholder.svg"; }} />
                    <div>
                      <strong>
                        {v.brand} {v.model}
                      </strong>
                      <small>
                        {Number(v.mileage).toLocaleString()} km - {v.fuel}
                      </small>
                    </div>
                  </div>
                </td>
                <td>{money(getPriceUSD(v), "USD", "en-US")}</td>
                <td>{v.year}</td>
                <td>
                  <select
                    className="status-select"
                    value={v.status}
                    onChange={(e) => change(v.id, e.target.value)}
                  >
                    {statuses.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </td>
                <td>
                  <div className="row-actions">
                    <Link to={`/cars/${v.id}`} title="Preview">
                      <Eye size={16} />
                    </Link>
                    <Link to={`/admin/edit/${v.id}`} title="Edit">
                      <Pencil size={16} />
                    </Link>
                    <button title="Delete" onClick={() => del(v.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && (
          <div className="table-empty">No vehicles match this view.</div>
        )}
      </div>
    </>
  );
}
function VehicleForm({ vehicles, setVehicles, edit = false }) {
  const { id } = useParams();
  const current = vehicles.find((v) => v.id === id);
  const nav = useNavigate();
  const [preview, setPreview] = useState(current?.image || "");
  const [fields, setFields] = useState(
    current ? { ...current, price: Math.round(getPriceUSD(current)), currency: "USD" } : {
      brand: "",
      model: "",
      year: 2024,
      price: "",
      currency: "USD",
      mileage: "",
      fuel: "Petrol",
      transmission: "Automatic",
      condition: "Used",
      color: "",
      status: "Available",
      image: "",
      description: "",
      location: "Kabul",
      bodyType: "Sedan",
      steering: "Left-hand drive",
    },
  );
  const set = (key, value) => setFields((f) => ({ ...f, [key]: value }));
  const upload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const url = String(reader.result);
        set("image", url);
        setPreview(url);
      };
      reader.readAsDataURL(file);
    }
  };
  const submit = (e) => {
    e.preventDefault();
    const car = {
      ...fields,
      id: edit ? id : `v${Date.now()}`,
      price: Number(fields.price),
      currency: fields.currency || "USD",
      priceIsDemo: true,
      year: Number(fields.year),
      mileage: Number(fields.mileage),
      image:
        preview ||
        fields.image ||
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85",
      features: fields.features || [
        "Premium interior",
        "Reverse camera",
        "Bluetooth connectivity",
      ],
      engine: fields.engine || "2.0L",
      drive: fields.drive || "Front wheel drive",
      doors: 4,
      location: fields.location || "Kabul",
      images: preview || fields.image ? [preview || fields.image] : [],
    };
    setVehicles((v) =>
      edit ? v.map((c) => (c.id === id ? car : c)) : [car, ...v],
    );
    nav("/admin/cars");
  };
  if (edit && !current)
    return (
      <div className="empty-state">
        <h2>Vehicle not found</h2>
        <Link to="/admin/cars">Back to inventory</Link>
      </div>
    );
  return (
    <>
      <div className="admin-heading">
        <div>
          <span className="eyebrow">INVENTORY</span>
          <h1>{edit ? "Edit vehicle" : "Add new vehicle"}</h1>
          <p>Enter vehicle information for the showroom collection.</p>
        </div>
      </div>
      <form className="vehicle-form" onSubmit={submit}>
        <div className="form-card">
          <h3>Vehicle details</h3>
          <div className="admin-form-grid">
            <label>
              Brand
              <input
                required
                value={fields.brand}
                onChange={(e) => set("brand", e.target.value)}
                placeholder="e.g. BMW"
              />
            </label>
            <label>
              Model
              <input
                required
                value={fields.model}
                onChange={(e) => set("model", e.target.value)}
                placeholder="e.g. X5 xDrive30d"
              />
            </label>
            <label>
              Year
              <input
                required
                type="number"
                min="1990"
                max="2030"
                value={fields.year}
                onChange={(e) => set("year", e.target.value)}
              />
            </label>
            <label>
              Price (USD demo)
              <input
                required
                type="number"
                min="1"
                value={fields.price}
                onChange={(e) => set("price", e.target.value)}
              />
            </label>
            <label>
              Mileage (km)
              <input
                required
                type="number"
                min="0"
                value={fields.mileage}
                onChange={(e) => set("mileage", e.target.value)}
              />
            </label>
            <label>
              Color
              <input
                required
                value={fields.color}
                onChange={(e) => set("color", e.target.value)}
                placeholder="Exterior color"
              />
            </label>
            <label>
              Fuel type
              <select
                value={fields.fuel}
                onChange={(e) => set("fuel", e.target.value)}
              >
                {["Petrol", "Diesel", "Hybrid", "Electric"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label>
              Transmission
              <select
                value={fields.transmission}
                onChange={(e) => set("transmission", e.target.value)}
              >
                <option>Automatic</option>
                <option>Manual</option>
              </select>
            </label>
            <label>
              Condition
              <select
                value={fields.condition}
                onChange={(e) => set("condition", e.target.value)}
              >
                <option>Used</option>
                <option>New</option>
              </select>
            </label>
            <label>
              Listing status
              <select
                value={fields.status}
                onChange={(e) => set("status", e.target.value)}
              >
                {statuses.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="full-label">
            Description
            <textarea
              rows="4"
              value={fields.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Describe the vehicle for potential buyers"
            />
          </label>
        </div>
        <div className="form-card">
          <h3>Vehicle image</h3>
          <p className="form-help">
            Upload an image from your device or paste an image URL.
          </p>
          <div className="upload-zone">
            {preview ? (
              <img src={preview} alt="Vehicle preview" />
            ) : (
              <div>
                <Upload />
                <strong>Choose a vehicle photo</strong>
                <span>Image preview is saved locally in this browser.</span>
              </div>
            )}
            <label className="button button-outline-dark upload-button">
              Upload image
              <input type="file" accept="image/*" onChange={upload} />
            </label>
          </div>
          <label className="full-label">
            Or use image URL
            <input
              value={fields.image || ""}
              onChange={(e) => {
                set("image", e.target.value);
                setPreview(e.target.value);
              }}
              placeholder="https://..."
            />
          </label>
        </div>
        <div className="form-actions">
          <Link className="button button-outline-dark" to="/admin/cars">
            Cancel
          </Link>
          <button className="button button-dark">
            {edit ? "Save changes" : "Add vehicle"} <ArrowRight size={16} />
          </button>
        </div>
      </form>
    </>
  );
}
function DemoPage({ title }) {
  return (
    <>
      <div className="admin-heading">
        <div>
          <span className="eyebrow">SHOWROOM</span>
          <h1>{title}</h1>
          <p>Frontend demonstration data only.</p>
        </div>
      </div>
      <section className="admin-panel coming-soon">
        <MessageSquare />
        <h3>This section is a demo placeholder</h3>
        <p>No customer records or server operations are connected.</p>
      </section>
    </>
  );
}
function Admin({ vehicles, setVehicles }) {
  return (
    <AdminLayout>
      <Routes>
        <Route index element={<AdminOverview vehicles={vehicles} />} />
        <Route
          path="cars"
          element={<ManageCars vehicles={vehicles} setVehicles={setVehicles} />}
        />
        <Route
          path="sold"
          element={
            <ManageCars
              vehicles={vehicles}
              setVehicles={setVehicles}
              onlySold
            />
          }
        />
        <Route
          path="add"
          element={
            <VehicleForm vehicles={vehicles} setVehicles={setVehicles} />
          }
        />
        <Route
          path="edit/:id"
          element={
            <VehicleForm vehicles={vehicles} setVehicles={setVehicles} edit />
          }
        />
        <Route path="inquiries" element={<DemoPage title="Inquiries" />} />
        <Route
          path="settings"
          element={<DemoPage title="Showroom settings" />}
        />
        <Route path="*" element={<AdminOverview vehicles={vehicles} />} />
      </Routes>
    </AdminLayout>
  );
}
function Site({ vehicles, setVehicles }) {
  return (
    <AppRoutes
      pages={{ Home, Cars, Details, About, Contact, NotFound, Admin }}
      vehicles={vehicles}
      setVehicles={setVehicles}
    />
  );
}

function AppContent() {
  const { vehicles, setVehicles } = useVehicles();
  return <Site vehicles={vehicles} setVehicles={setVehicles} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <VehicleProvider>
          <AppContent />
        </VehicleProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
