'use client';

import { useState } from 'react';
import Link from 'next/link';
import { groups } from '@/data/routines';
import RoutineCard from './RoutineCard';

export default function RoutineBoard({ routines }) {
  const [group, setGroup] = useState('all');
  const [keyword, setKeyword] = useState('');
  const query = keyword.trim().toLowerCase();
  const filtered = routines.filter(
    (item) =>
      (group === 'all' || item.group === group) &&
      (item.title.toLowerCase().includes(query) ||
        item.exercises.some((exercise) => exercise.name.toLowerCase().includes(query))),
  );

  return (
    <>
      <section className="hero">
        <div className="eyebrow">WORKOUT LIBRARY</div>
        <h1>오늘은 어떤 운동을 할까요?</h1>
        <p>루틴을 고르고, 마친 세트마다 무게와 횟수를 기록해 보세요.</p>
        <Link href="/today">오늘 운동 확인하기　→</Link>
        <div className="barbell" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </section>
      <div className="row controls">
        <div className="tabs">
          {Object.entries({ all: '전체', ...groups }).map(([key, label]) => (
            <button key={key} aria-pressed={key === group} onClick={() => setGroup(key)}>
              {label}
            </button>
          ))}
        </div>
        <label className="search">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="M15 15l6 6" />
          </svg>
          <input
            type="search"
            aria-label="루틴 또는 운동명 검색"
            value={keyword}
            placeholder="루틴 또는 운동명 검색"
            onChange={(e) => setKeyword(e.target.value)}
          />
        </label>
      </div>
      <h2>
        운동 루틴 <span aria-live="polite">{filtered.length}개</span>
      </h2>
      <div className="grid">
        {filtered.map((item) => (
          <RoutineCard key={item.id} routine={item} />
        ))}
      </div>
      {!filtered.length && (
        <div className="empty">
          <p>조건에 맞는 루틴이 없어요.</p>
          <button
            className="btn"
            onClick={() => {
              setGroup('all');
              setKeyword('');
            }}
          >
            전체 루틴 보기
          </button>
        </div>
      )}
    </>
  );
}
