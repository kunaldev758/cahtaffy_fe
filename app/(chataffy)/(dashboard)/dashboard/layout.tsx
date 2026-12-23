import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Chataffy | Dashboard',
  description: 'Chataffy | Dashboard',
}

export default function DashboardPageLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
