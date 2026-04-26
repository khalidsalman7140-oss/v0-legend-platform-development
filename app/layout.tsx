import type { Metadata } from 'next'
import { Cairo } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cairo = Cairo({ 
  subsets: ["arabic", "latin"],
  variable: '--font-cairo',
})

export const metadata: Metadata = {
  title: 'الأسطورة للدعاية والإعلان | The Legend Platform',
  description: 'منصة الأسطورة الرقمية للدعاية والإعلان وتجهيز العرسان - إب، اليمن. خدمات الطباعة الرقمية، الهوية البصرية، تصميم الشعارات، تجهيزات الأفراح VIP.',
  keywords: ['الأسطورة إب', 'دعاية وإعلان', 'طباعة رقمية', 'تجهيز عرسان', 'اليمن', 'تصميم شعارات', 'هوية بصرية'],
  authors: [{ name: 'المهندس خالد سلمان' }],
  creator: 'المهندس خالد سلمان',
  openGraph: {
    title: 'الأسطورة للدعاية والإعلان',
    description: 'منصة الأسطورة الرقمية - خدمات احترافية في الدعاية والإعلان وتجهيز العرسان',
    locale: 'ar_YE',
    type: 'website',
  },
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
    <html lang="ar" dir="rtl" className="bg-background">
      <body className={`${cairo.className} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
