import { connection } from 'next/server'
import ClimbingExplorer from '@/components/ClimbingExplorer'
import ClimbingGuide from '@/components/ClimbingGuide'
import Hero from '@/components/Hero'

export default async function Home() {
  // Next.js attaches the request's CSP nonce when it renders this page.
  await connection()

  return (
    <>
      <Hero />
      <ClimbingExplorer />
      <ClimbingGuide />
    </>
  )
}
