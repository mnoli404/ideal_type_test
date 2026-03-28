import type { Metadata } from 'next'
import { Noto_Sans_KR, Poor_Story } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const notoSansKr = Noto_Sans_KR({ 
  subsets: ["latin"],
  variable: '--font-noto-sans-kr',
  weight: ['400', '700', '900']
});

const poorStory = Poor_Story({ 
  subsets: ["latin"],
  variable: '--font-poor-story',
  weight: '400'
});

export const metadata: Metadata = {
  title: '💕 내 이상형 프로그래밍 언어는? 💕',
  description: '컴퓨터 언어가 연인이라면? MBTI식 테스트로 알아보는 나의 코딩 소울메이트!',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <body className={`${notoSansKr.variable} ${poorStory.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
