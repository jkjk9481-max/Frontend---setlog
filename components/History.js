'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { dateLabel, loadLog, saveLog, volume } from '@/lib/log';

export default function History() {
  const [history, setHistory] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      setHistory(loadLog().history);
    } catch {
      setError('기록을 읽을 수 없어요. 브라우저 저장소를 확인해 주세요.');
    }
  }, []);

  function remove(id) {
    if (!confirm('이 운동 기록을 삭제할까요?')) return;
    try {
      const log = loadLog();
      const remaining = log.history.filter((record) => record.id !== id);
      saveLog({ ...log, history: remaining });
      setHistory(remaining);
      setError('');
    } catch {
      setError('삭제하지 못했어요. 저장 공간을 확인해 주세요.');
    }
  }

  if (!history) return <p role="status">{error || '기록을 불러오는 중…'}</p>;
  if (!history.length)
    return (
      <div className="empty">
        <h1>아직 완료한 운동이 없어요.</h1>
        <Link className="btn" href="/">
          첫 루틴 고르기
        </Link>
      </div>
    );

  const days = new Set(history.map((item) => dateLabel(item.finishedAt))).size;
  const setCount = history.reduce((sum, item) => sum + item.sets.length, 0);
  return (
    <>
      <div className="eyebrow">TRAINING HISTORY</div>
      <h1>운동 기록</h1>
      <div className="stats">
        <div>
          운동한 날<b>{days}일</b>
        </div>
        <div>
          운동 횟수<b>{history.length}회</b>
        </div>
        <div>
          완료 세트<b>{setCount}세트</b>
        </div>
      </div>
      {error && <p role="alert">{error}</p>}
      {history.map((record) => (
        <article className="panel" key={record.id}>
          <div className="row">
            <span className="eyebrow">{dateLabel(record.finishedAt)}</span>
            <button onClick={() => remove(record.id)}>삭제</button>
          </div>
          <h2>{record.title}</h2>
          <p>
            {record.sets.length}세트 · 총 볼륨 {volume(record.sets).toLocaleString('ko-KR')} kg
          </p>
          <details>
            <summary>세트별 기록</summary>
            {record.sets.map((item) => (
              <div className="row exercise" key={item.name + item.number}>
                <span>
                  {item.name} · {item.number}세트
                </span>
                <strong>
                  {item.weight} kg × {item.reps}회
                </strong>
              </div>
            ))}
          </details>
          <Link className="again" href={'/routines/' + record.routineId}>
            이 루틴 다시 보기　→
          </Link>
        </article>
      ))}
    </>
  );
}
