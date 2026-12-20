'use client';

export default function ErrorPage({ retry }) {
  return (
    <main className="empty">
      <h1>화면을 불러오지 못했어요.</h1>
      <button onClick={() => retry()}>다시 시도</button>
    </main>
  );
}
