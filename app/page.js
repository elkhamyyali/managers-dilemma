import Game from "../components/Game";

export default function Home() {
  return (
    <main className="wrap">
      <header className="hero">
        <div className="eyebrow">Football decisions game</div>
        <h1>The Manager&apos;s Dilemma</h1>
        <p className="lead">It&apos;s the 70th minute. 0-0. The crowd wants blood and your star is sulking. You have 15 seconds. <b>Six calls. 90 seconds.</b> Survive.</p>
      </header>
      <Game />
      <section className="info">
        <h2>How it works</h2>
        <ul>
          <li><b>Three meters.</b> Fans, Board and Squad all start at 50. Keep any of them from hitting zero.</li>
          <li><b>Every call has a price.</b> Nothing is free. The popular choice often costs you the dressing room.</li>
          <li><b>Daily match.</b> Everyone gets the same six situations each day. Keep your streak, compare with friends.</li>
          <li><b>Share your ending.</b> Get a card with your manager style and score.</li>
        </ul>
        <h2>FAQ</h2>
        <details><summary>Is it free?</summary><p>Yes. No sign-up, no tracking accounts. Your streak is stored only in your browser.</p></details>
        <details><summary>Are these real clubs or players?</summary><p>No. Every situation is original and fictional. No club names, badges or player photos are used.</p></details>
        <details><summary>How is the score worked out?</summary><p>Each choice moves Fans, Board and Squad. Your final score is the sum of all three out of 300, and your manager style comes from the meter you built highest.</p></details>
      </section>
      <footer className="foot">
        Made by <a href="https://tacticpulse.vercel.app" rel="noopener">TacticPulse</a>. Football tactics explained, plus the Football IQ quiz.
      </footer>
    </main>
  );
}
