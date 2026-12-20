import Link from 'next/link';
import { groups } from '@/data/routines';

export default function RoutineCard({ routine }) {
  const count = routine.exercises.reduce((sum, item) => sum + item.sets, 0);
  return (
    <Link className={'card ' + routine.group} href={'/routines/' + routine.id}>
      <div className="row">
        <span className="tag">{groups[routine.group]}</span>
        <span className="type">{routine.tag}</span>
      </div>
      <h3>{routine.title}</h3>
      <p>{routine.exercises.map((item) => item.name).join(' · ')}</p>
      <div className="row meta">
        약 {routine.minutes}분　·　{count}세트 <span>↗</span>
      </div>
    </Link>
  );
}
