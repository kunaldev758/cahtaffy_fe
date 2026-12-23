import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Chataffy | Human Agent',
  description: 'Chataffy | Human Agent',
}

export default function HumanAgentPageLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
