export default function SetRow({ item, onChange }) {
  const label = item.name + ' ' + item.number + '세트 ';
  const valid =
    item.weight !== '' &&
    Number(item.weight) >= 0 &&
    Number(item.weight) <= 9999 &&
    Number.isInteger(Number(item.reps)) &&
    Number(item.reps) > 0 &&
    Number(item.reps) <= 999;

  return (
    <div className={'setRow' + (item.done ? ' checked' : '')}>
      <strong>{item.number}</strong>
      <input
        aria-label={label + '무게'}
        type="number"
        inputMode="decimal"
        min="0"
        max="9999"
        step="any"
        disabled={item.done}
        value={item.weight}
        onChange={(e) => onChange({ weight: e.target.value })}
      />
      <input
        aria-label={label + '횟수'}
        type="number"
        inputMode="numeric"
        min="1"
        max="999"
        disabled={item.done}
        value={item.reps}
        onChange={(e) => onChange({ reps: e.target.value })}
      />
      <button
        aria-label={label + '완료'}
        aria-pressed={item.done}
        disabled={!valid}
        onClick={() => onChange({ done: !item.done })}
      >
        ✓
      </button>
      {!valid && <small>무게는 0~9999kg, 횟수는 1~999 사이의 정수로 입력하세요.</small>}
    </div>
  );
}
