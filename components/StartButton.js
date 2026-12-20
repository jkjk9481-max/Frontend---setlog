'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { loadLog, newWorkout, saveLog } from '@/lib/log';

export default function StartButton({ routine }) {
  const router = useRouter();
  const [error, setError] = useState(false);

  function start() {
    try {
      const log = loadLog();
      if (log.draft?.routineId !== routine.id) {
        if (log.draft && !confirm('진행 중인 ‘' + log.draft.title + '’ 기록을 지우고 바꿀까요?'))
          return;
        const previous = log.history.find((item) => item.routineId === routine.id);
        saveLog({ ...log, draft: newWorkout(routine, previous) });
      }
      router.push('/today');
    } catch {
      setError(true);
    }
  }

  return (
    <>
      <button className="btn full" onClick={start}>
        오늘 운동으로 선택　→
      </button>
      <p className="note">
        진행 중인 같은 루틴은 이어서 열려요. 새로 시작하면 직전 기록의 무게와 횟수를 불러와요.
      </p>
      {error && <p role="alert">브라우저 저장소를 확인해 주세요. 기존 기록은 그대로 두었어요.</p>}
    </>
  );
}
