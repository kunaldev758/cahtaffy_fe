import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Chataffy | Agent Login',
  description: 'Chataffy | Agent Login',
}

export default function AgentLoginLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
