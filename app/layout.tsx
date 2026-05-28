import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FB 粉專基礎健檢表｜東東社群工具箱',
  description: '3 分鐘檢查你的 FB 粉專像不像一間可以讓客人安心走進來的店。',
  openGraph: {
    title: 'FB 粉專基礎健檢表',
    description: '你的粉專看起來像不像一間可以讓客人安心走進來的店？',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
