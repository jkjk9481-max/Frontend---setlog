// 운동 이름, 예정 세트 수, 기본 반복 횟수. 수업 실습을 위한 예시 데이터.
export const groups = { upper: '상체', lower: '하체', full: '전신' };

const routines = [
  {
    id: 1,
    group: 'upper',
    title: '가슴과 삼두',
    tag: 'PUSH',
    minutes: 35,
    exercises: [
      { name: '벤치 프레스', sets: 3, reps: 10 },
      { name: '인클라인 덤벨 프레스', sets: 3, reps: 10 },
      { name: '케이블 푸시다운', sets: 3, reps: 12 },
    ],
  },
  {
    id: 2,
    group: 'lower',
    title: '하체 기본기',
    tag: 'LEGS',
    minutes: 40,
    exercises: [
      { name: '스쿼트', sets: 4, reps: 8 },
      { name: '레그 프레스', sets: 3, reps: 10 },
      { name: '레그 컬', sets: 3, reps: 12 },
    ],
  },
  {
    id: 3,
    group: 'full',
    title: '맨몸으로 가볍게',
    tag: 'BODYWEIGHT',
    minutes: 15,
    exercises: [
      { name: '맨몸 스쿼트', sets: 2, reps: 12 },
      { name: '푸시업', sets: 2, reps: 8 },
      { name: '버드독', sets: 2, reps: 10 },
    ],
  },
  {
    id: 4,
    group: 'upper',
    title: '등과 이두',
    tag: 'PULL',
    minutes: 30,
    exercises: [
      { name: '랫 풀다운', sets: 3, reps: 10 },
      { name: '시티드 로우', sets: 3, reps: 10 },
      { name: '덤벨 컬', sets: 2, reps: 12 },
    ],
  },
  {
    id: 5,
    group: 'full',
    title: '덤벨 하나로 전신',
    tag: 'DUMBBELL',
    minutes: 25,
    exercises: [
      { name: '고블릿 스쿼트', sets: 3, reps: 10 },
      { name: '원암 덤벨 로우', sets: 2, reps: 10 },
      { name: '덤벨 숄더 프레스', sets: 2, reps: 10 },
    ],
  },
  {
    id: 6,
    group: 'lower',
    title: '둔근과 허벅지',
    tag: 'GLUTES',
    minutes: 30,
    exercises: [
      { name: '힙 쓰러스트', sets: 3, reps: 10 },
      { name: '리버스 런지', sets: 3, reps: 10 },
      { name: '힙 어브덕션', sets: 2, reps: 12 },
    ],
  },
];

export default routines;
