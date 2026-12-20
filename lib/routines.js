import routines from '@/data/routines';

export async function getRoutines() {
  'use cache';
  return routines;
}

export async function getRoutine(id) {
  'use cache';
  return routines.find((routine) => String(routine.id) === id);
}
