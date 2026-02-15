import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '助成金デモ',
  description: '助成金一覧のデモアプリ'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <header className="header">
          <Link href="/" className="logo">
            助成金デモ
          </Link>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
