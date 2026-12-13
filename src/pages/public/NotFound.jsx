import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

export default function NotFound() {
  const { isPersian } = useLanguage();
  return (
    <main className="wrap empty-state">
      <span className="eyebrow">{isPersian ? "۴۰۴ - صفحه پیدا نشد" : "404 - PAGE NOT FOUND"}</span>
      <h1>{isPersian ? "این صفحه را پیدا نکردیم." : "We couldn't find that page."}</h1>
      <p>{isPersian ? "ممکن است صفحه جابه‌جا شده باشد یا نشانی آن اشتباه باشد." : "The page may have moved, or the address may be incorrect."}</p>
      <Link to="/" className="button button-dark">{isPersian ? "بازگشت به خانه" : "Return home"}</Link>
    </main>
  );
}
