import { Hero } from '@/components/sections/Hero'
import { Manifesto } from '@/components/sections/Manifesto'
import { Origin } from '@/components/sections/Origin'
import { Community } from '@/components/sections/Community'
import { StayClose } from '@/components/sections/StayClose'

export function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Origin />
      <Community />
      <StayClose />
    </>
  )
}
