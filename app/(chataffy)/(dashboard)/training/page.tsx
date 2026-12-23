import type { Metadata } from 'next'
import Training from '../setup/training/_components/training'

export const metadata: Metadata = {
  title: 'Chataffy | Training',
  description: 'Chataffy | Training',
}

export default function TrainingPage() {
  return <Training />
}
