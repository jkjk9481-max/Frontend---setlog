import './globals.css';
import Header from '@/components/Header';

export const metadata = {
  title: { default: 'SETLOG | 운동 루틴', template: '%s | SETLOG' },
  description: '루틴을 선택하고 운동한 세트만 모아 기록합니다.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
        <footer>SETLOG　·　운동 기록은 현재 브라우저에 저장됩니다.</footer>
      </body>
    </html>
  );
}
