import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="empty">
      <h1>루틴을 찾을 수 없어요.</h1>
      <Link className="btn" href="/">
        루틴 목록으로
      </Link>
    </main>
  );
}
