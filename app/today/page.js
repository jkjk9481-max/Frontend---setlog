import Workout from '@/components/Workout';

export const metadata = { title: '오늘 운동' };
export default function TodayPage() {
  return (
    <main className="narrow">
      <Workout />
    </main>
  );
}
