"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { pickRun, dayKey, clamp, rank, RUN_LENGTH, SECONDS_PER_CALL, METERS, SITE } from "../lib/game";

const LS = "md-v1";
function load() { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch { return {}; } }
function save(o) { try { localStorage.setItem(LS, JSON.stringify(o)); } catch {} }

function Meters({ m, delta }) {
  return (
    <div className="meters" aria-label="Manager meters">
      {METERS.map((n, i) => (
        <div key={n} className="meter">
          <div className="mlabel"><span>{n}</span><b>{m[i]}{delta && delta[i] ? <i className={delta[i] > 0 ? "up" : "dn"}> {delta[i] > 0 ? "+" : ""}{delta[i]}</i> : null}</b></div>
          <div className="bar"><div className={"fill f" + i} style={{ width: m[i] + "%" }} /></div>
        </div>
      ))}
    </div>
  );
}

function drawCard(res, mode) {
  const c = document.createElement("canvas");
  c.width = 1080; c.height = 1080;
  const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 0, 1080);
  g.addColorStop(0, "#0b1530"); g.addColorStop(1, "#050a18");
  x.fillStyle = g; x.fillRect(0, 0, 1080, 1080);
  x.fillStyle = "#22c55e"; x.fillRect(0, 0, 1080, 14);
  x.fillStyle = "#94a3b8"; x.font = "600 36px system-ui, sans-serif";
  x.fillText("THE MANAGER'S DILEMMA", 70, 120);
  x.fillStyle = "#22c55e"; x.font = "700 40px system-ui, sans-serif";
  x.fillText(mode === "daily" ? "DAILY " + dayKey() : "QUICK MATCH", 70, 175);
  x.fillStyle = "#fff"; x.font = "800 98px system-ui, sans-serif";
  const words = res.title.split(" "); let line = "", y = 380;
  for (const w of words) { if ((line + w).length > 14) { x.fillText(line.trim(), 70, y); y += 110; line = ""; } line += w + " "; }
  x.fillText(line.trim(), 70, y);
  x.fillStyle = "#a7f3d0"; x.font = "600 46px system-ui, sans-serif";
  x.fillText(res.style, 70, y + 80);
  x.fillStyle = "#fff"; x.font = "800 190px system-ui, sans-serif";
  x.fillText(String(res.total), 70, 800);
  x.fillStyle = "#94a3b8"; x.font = "600 40px system-ui, sans-serif";
  x.fillText("/ 300", 70 + x.measureText(String(res.total)).width + 30 + 0, 800);
  const cols = ["#f59e0b", "#38bdf8", "#22c55e"];
  res.m.forEach((v, i) => {
    const bx = 70 + i * 330;
    x.fillStyle = "#94a3b8"; x.font = "600 30px system-ui, sans-serif"; x.fillText(METERS[i] + " " + v, bx, 880);
    x.fillStyle = "#1e293b"; x.fillRect(bx, 900, 300, 18);
    x.fillStyle = cols[i]; x.fillRect(bx, 900, 3 * v, 18);
  });
  x.fillStyle = "#cbd5e1"; x.font = "600 34px system-ui, sans-serif";
  x.fillText("Can you beat me? " + SITE.replace("https://", ""), 70, 1010);
  return c;
}

export default function Game() {
  const [stage, setStage] = useState("menu"); // menu | play | result
  const [mode, setMode] = useState("daily");
  const [run, setRun] = useState([]);
  const [idx, setIdx] = useState(0);
  const [m, setM] = useState([50, 50, 50]);
  const [picked, setPicked] = useState(null);
  const [left, setLeft] = useState(SECONDS_PER_CALL);
  const [store, setStore] = useState({});
  const [res, setRes] = useState(null);
  const [toast, setToast] = useState("");
  const log = useRef([]);
  const timer = useRef(null);

  useEffect(() => { setStore(load()); }, []);

  const start = (md) => {
    setMode(md);
    setRun(pickRun(md === "daily" ? "daily-" + dayKey() : null));
    setIdx(0); setM([50, 50, 50]); setPicked(null); setLeft(SECONDS_PER_CALL); log.current = [];
    setStage("play");
  };

  const finish = useCallback((meters, md) => {
    const r = { ...rank(meters), m: meters };
    const s = load();
    const today = dayKey();
    s.best = Math.max(s.best || 0, r.total);
    s.played = (s.played || 0) + 1;
    if (md === "daily") {
      if (s.lastDaily !== today) {
        const y = new Date(); y.setUTCDate(y.getUTCDate() - 1);
        s.streak = s.lastDaily === dayKey(y) ? (s.streak || 0) + 1 : 1;
        s.lastDaily = today; s.dailyScore = r.total;
      }
      s.longest = Math.max(s.longest || 0, s.streak || 0);
    }
    save(s); setStore(s); setRes(r); setStage("result");
  }, []);

  const choose = useCallback((opt) => {
    if (picked) return;
    clearInterval(timer.current);
    const fx = opt ? opt.fx : [-5, -5, -5];
    const out = opt ? opt.out : "You froze. The bench noticed, the clock ran out.";
    const nm = m.map((v, i) => clamp(v + fx[i]));
    setM(nm); setPicked({ out, fx, label: opt ? opt.label : "No decision", m: nm });
  }, [picked, m]);

  useEffect(() => {
    if (stage !== "play" || picked) return;
    setLeft(SECONDS_PER_CALL);
    timer.current = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(timer.current);
  }, [stage, idx, picked]);

  useEffect(() => { if (stage === "play" && !picked && left <= 0) choose(null); }, [left, stage, picked, choose]);

  const next = () => {
    const lowest = Math.min(...m);
    if (idx + 1 >= RUN_LENGTH || lowest <= 0) { finish(m, mode); return; }
    setIdx(idx + 1); setPicked(null);
  };

  const shareText = res ? `I finished as "${res.title}" (${res.total}/300) on The Manager's Dilemma. 90 seconds, 6 big calls. Can you beat me?` : "";
  const shareUrl = res ? `${SITE}/r?t=${encodeURIComponent(res.title)}&s=${res.total}&st=${encodeURIComponent(res.style)}` : SITE;

  const share = async () => {
    try {
      const canvas = drawCard(res, mode);
      const blob = await new Promise((r) => canvas.toBlob(r, "image/png"));
      const file = new File([blob], "managers-dilemma.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], text: shareText + " " + shareUrl });
        return;
      }
      if (navigator.share) { await navigator.share({ text: shareText, url: shareUrl }); return; }
      await navigator.clipboard.writeText(shareText + " " + shareUrl);
      setToast("Copied. Paste it anywhere."); setTimeout(() => setToast(""), 2500);
    } catch {}
  };
  const download = () => {
    const a = document.createElement("a");
    a.href = drawCard(res, mode).toDataURL("image/png"); a.download = "managers-dilemma.png"; a.click();
  };

  if (stage === "menu") {
    const doneToday = store.lastDaily === dayKey();
    return (
      <div className="panel">
        <div className="stats">
          <div><b>{store.streak && (store.lastDaily === dayKey() || (() => { const y = new Date(); y.setUTCDate(y.getUTCDate() - 1); return store.lastDaily === dayKey(y); })()) ? store.streak : 0}</b><span>day streak</span></div>
          <div><b>{store.best || "-"}</b><span>best score</span></div>
          <div><b>{store.played || 0}</b><span>matches</span></div>
        </div>
        <button className="btn primary big" onClick={() => start("daily")}>{doneToday ? "Replay today's match" : "Play today's match"}</button>
        {doneToday ? <p className="muted center">Today's score: {store.dailyScore}. Streak counts once per day.</p> : <p className="muted center">Everyone gets the same 6 calls today. Compare with friends.</p>}
        <button className="btn ghost" onClick={() => start("quick")}>Quick random match</button>
      </div>
    );
  }

  if (stage === "play") {
    const sc = run[idx];
    return (
      <div className="panel">
        <div className="topline"><span>Call {idx + 1} of {RUN_LENGTH}</span><span className={"clock" + (left <= 5 && !picked ? " hot" : "")}>{picked ? "" : left + "s"}</span></div>
        <div className="bar timer"><div className="fill ft" style={{ width: picked ? 0 : (left / SECONDS_PER_CALL) * 100 + "%" }} /></div>
        <Meters m={picked ? picked.m : m} delta={picked ? picked.fx : null} />
        <div className="scene">
          <div className="tag">{sc.min ? sc.min + "'" : "Before kick-off"} · {sc.score}</div>
          <h2>{sc.title}</h2>
          <p>{sc.text}</p>
        </div>
        {!picked ? (
          <div className="opts">
            {sc.options.map((o) => (<button key={o.i} className="btn opt" onClick={() => choose(o)}>{o.label}</button>))}
          </div>
        ) : (
          <div className="outcome">
            <div className="tag">You chose: {picked.label}</div>
            <p>{picked.out}</p>
            <button className="btn primary" onClick={next}>{idx + 1 >= RUN_LENGTH || Math.min(...m) <= 0 ? "See your result" : "Next call"}</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="panel result">
      <div className="tag">{mode === "daily" ? "Daily match " + dayKey() : "Quick match"}</div>
      <h2 className="rtitle">{res.title}</h2>
      <p className="style">{res.style}</p>
      <div className="score"><b>{res.total}</b><span>/ 300</span></div>
      <Meters m={res.m} />
      {res.sacked ? <p className="muted">One of your meters hit zero. The board has seen enough.</p> : null}
      <button className="btn primary big" onClick={share}>Share my result</button>
      <div className="row">
        <button className="btn ghost" onClick={download}>Save image</button>
        <button className="btn ghost" onClick={() => start("quick")}>Play again</button>
      </div>
      <button className="btn link" onClick={() => setStage("menu")}>Back to menu</button>
      {toast ? <div className="toast">{toast}</div> : null}
    </div>
  );
}
