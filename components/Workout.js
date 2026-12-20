'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { dateLabel, loadLog, saveLog, volume } from '@/lib/log';
import SetRow from './SetRow';

export default function Workout() {
  const router = useRouter();
  const [log, setLog] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      setLog(loadLog());
    } catch {
      setError('운동을 불러올 수 없어요. 브라우저 저장소를 확인해 주세요.');
    }
  }, []);

  if (!log) return <p role="status">{error || '진행 중인 운동을 불러오는 중…'}</p>;
  const draft = log.draft;
  if (!draft)
    return (
      <div className="empty">
        <h1>진행 중인 운동이 없어요.</h1>
        <Link className="btn" href="/">
          루틴 선택하기
        </Link>
      </div>
    );

  const completed = draft.sets.filter((item) => item.done);
  const names = [...new Set(draft.sets.map((item) => item.name))];
  const total = volume(completed);

  function update(nextLog) {
    try {
      if (loadLog().draft?.id !== draft.id) {
        setError('다른 화면에서 운동이 바뀌었어요. 새로고침해 주세요.');
        return false;
      }
      saveLog(nextLog);
      setLog(nextLog);
      setError('');
      return true;
    } catch {
      setError('저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.');
      return false;
    }
  }

  function changeSet(target, changes) {
    const sets = draft.sets.map((item) => (item === target ? { ...item, ...changes } : item));
    update({ ...log, draft: { ...draft, sets } });
  }

  function finish() {
    if (
      !completed.length ||
      !confirm('완료한 ' + completed.length + '세트만 기록하고 운동을 마칠까요?')
    )
      return;
    const record = { ...draft, sets: completed, finishedAt: Date.now() };
    if (update({ draft: null, history: [record, ...log.history] })) router.push('/history');
  }

  return (
    <>
      <div className="eyebrow">오늘 운동　/　{dateLabel(draft.id)} 시작</div>
      <h1>{draft.title}</h1>
      <section className="stats" aria-live="polite">
        <div>
          완료 세트
          <b>
            {completed.length} / {draft.sets.length}
          </b>
        </div>
        <div>
          총 볼륨<b>{total.toLocaleString('ko-KR')} kg</b>
        </div>
        <progress aria-label="완료 세트" value={completed.length} max={draft.sets.length} />
      </section>
      <p className="note">
        맨몸 운동은 0kg으로 기록하세요. 완료 표시를 다시 누르면 수정할 수 있어요.
      </p>
      {error && <p role="alert">{error}</p>}
      {names.map((name, index) => (
        <section className="panel" key={name}>
          <h2>
            <em>0{index + 1}</em>
            {name}
          </h2>
          <div className="setRow labels">
            <span>세트</span>
            <span>무게 (kg)</span>
            <span>횟수</span>
            <span>완료</span>
          </div>
          {draft.sets
            .filter((item) => item.name === name)
            .map((item) => (
              <SetRow
                key={item.number}
                item={item}
                onChange={(changes) => changeSet(item, changes)}
              />
            ))}
        </section>
      ))}
      <div className="row actions">
        <button
          onClick={() => {
            if (confirm('진행 중인 운동을 삭제할까요?')) update({ ...log, draft: null });
          }}
        >
          운동 취소
        </button>
        <button className="btn" disabled={!completed.length} onClick={finish}>
          운동 완료 · {completed.length}세트 저장
        </button>
      </div>
    </>
  );
}
