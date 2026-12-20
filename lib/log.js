const key = 'setlog-v1';

// 한 번에 저장해 운동 종료 시 진행 중인 기록과 완료 내역이 함께 바뀐다.
export function loadLog() {
  const raw = localStorage.getItem(key);
  if (raw === null) return { draft: null, history: [] };
  const log = JSON.parse(raw);
  if (!Array.isArray(log.history) || (log.draft && !Array.isArray(log.draft.sets))) {
    throw new Error('잘못된 기록 형식');
  }
  return log;
}

export function saveLog(log) {
  localStorage.setItem(key, JSON.stringify(log));
}

export function newWorkout(routine, previous) {
  const sets = [];
  // 같은 운동, 같은 순번의 이전 기록을 기본값으로 채운다.
  routine.exercises.forEach((exercise) => {
    for (let number = 1; number <= exercise.sets; number++) {
      const last = previous?.sets.find((s) => s.name === exercise.name && s.number === number);
      sets.push({
        name: exercise.name,
        number,
        weight: last?.weight ?? '0',
        reps: last?.reps ?? String(exercise.reps),
        done: false,
      });
    }
  });
  return { id: Date.now(), routineId: routine.id, title: routine.title, sets };
}

export function volume(sets) {
  return sets.reduce((sum, set) => sum + Number(set.weight) * Number(set.reps), 0);
}

export function dateLabel(time) {
  return new Date(time).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
