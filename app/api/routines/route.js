import routines from '@/data/routines';

export function GET(request) {
  const group = request.nextUrl.searchParams.get('group');
  return Response.json(group ? routines.filter((item) => item.group === group) : routines);
}
