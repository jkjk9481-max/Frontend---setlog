'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const path = usePathname();
  const active = path.startsWith('/routines/') ? '/' : path;
  return (
    <header>
      <nav>
        <Link className="logo" href="/">
          <i aria-hidden="true" />
          SETLOG
        </Link>
        {[
          ['/', '루틴 찾기'],
          ['/today', '오늘 운동'],
          ['/history', '운동 기록'],
        ].map(([href, label]) => (
          <Link key={href} href={href} aria-current={active === href ? 'page' : undefined}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
