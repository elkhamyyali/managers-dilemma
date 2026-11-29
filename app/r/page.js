import Link from "next/link";
import { SITE } from "../../lib/game";

export function generateMetadata({ searchParams }) {
  const t = String(searchParams?.t || "A Manager").slice(0, 40);
  const s = String(searchParams?.s || "").slice(0, 3);
  const st = String(searchParams?.st || "").slice(0, 40);
  const img = `/api/og?t=${encodeURIComponent(t)}&s=${encodeURIComponent(s)}&st=${encodeURIComponent(st)}`;
  const title = `I finished as "${t}"${s ? " (" + s + "/300)" : ""} | The Manager's Dilemma`;
  const description = "Six big calls in 90 seconds. Can you beat this score?";
  return { title, description, robots: { index: false }, openGraph: { title, description, images: [{ url: img, width: 1200, height: 630 }] }, twitter: { card: "summary_large_image", title, description, images: [img] } };
}

export default function Shared({ searchParams }) {
  const t = String(searchParams?.t || "A Manager").slice(0, 40);
  const s = String(searchParams?.s || "").slice(0, 3);
  const st = String(searchParams?.st || "").slice(0, 40);
  return (
    <main className="wrap">
      <div className="panel result">
        <div className="tag">A friend's result</div>
        <h1 className="rtitle">{t}</h1>
        {st ? <p className="style">{st}</p> : null}
        {s ? <div className="score"><b>{s}</b><span>/ 300</span></div> : null}
        <Link className="btn primary big" href="/">Beat this score</Link>
      </div>
    </main>
  );
}
