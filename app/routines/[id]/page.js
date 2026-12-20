import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import routines, { groups } from '@/data/routines';
import { getRoutine } from '@/lib/routines';
import StartButton from '@/components/StartButton';

export function generateStaticParams() {
  return routines.map((routine) => ({ id: String(routine.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const routine = await getRoutine(id);
  return { title: routine ? routine.title : '없는 루틴' };
}

export default function DetailPage({ params }) {
  return (
    <main className="narrow">
      <Link href="/">← 루틴 찾기</Link>
      <Suspense fallback={<p>루틴을 불러오는 중…</p>}>
        <RoutineDetail params={params} />
      </Suspense>
    </main>
  );
}

async function RoutineDetail({ params }) {
  const { id } = await params;
  const routine = await getRoutine(id);
  if (!routine) notFound();
  return (
    <>
      <section className="panel">
        <div className="eyebrow">
          {routine.tag}　/　{groups[routine.group]}
        </div>
        <h1>{routine.title}</h1>
        <p>
          약 {routine.minutes}분 · {routine.exercises.length}종목
        </p>
        {routine.exercises.map((item, index) => (
          <div className="row exercise" key={item.name}>
            <strong>
              <em>0{index + 1}</em>
              {item.name}
            </strong>
            <span>
              {item.sets}세트 × {item.reps}회
            </span>
          </div>
        ))}
      </section>
      <StartButton routine={routine} />
    </>
  );
}
