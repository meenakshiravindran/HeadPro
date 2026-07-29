import Solution from '../components/Solution'
import Features from '../components/Features'
import HowToWear from '../components/HowToWear'
import Scenarios from '../components/Scenarios'
import FinalCTA from '../components/FinalCTA'
import PageHero from '../components/PageHero'

export default function Product() {
  return (
    <>
      <PageHero
        eyebrow="The Product"
        title="Every detail, engineered for the Indian ride."
        copy="From the fabric to the fit — see exactly what makes HeadPro the layer your helmet was always missing."
        image="/images/rider-profile.jpg"
      />
      <Solution />
      <Features />
      <HowToWear />
      <Scenarios />
      <FinalCTA />
    </>
  )
}
