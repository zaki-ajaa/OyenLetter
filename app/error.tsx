"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="panel">
      <h1>Ups!</h1>
      <div className="box">Oyen tersandung sebentar. Coba lagi, ya.</div>
      <button onClick={reset}>Coba lagi</button>
    </main>
  );
}
