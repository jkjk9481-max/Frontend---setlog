import { getRoutines } from '@/lib/routines';
import RoutineBoard from '@/components/RoutineBoard';

export default async function Home() {
  const routines = await getRoutines();
  return (
    <main>
      <RoutineBoard routines={routines} />
    </main>
  );
}
