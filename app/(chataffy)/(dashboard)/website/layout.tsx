import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Chataffy | Website',
  description: 'Chataffy | Website',
}

export default function WebsitePageLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
