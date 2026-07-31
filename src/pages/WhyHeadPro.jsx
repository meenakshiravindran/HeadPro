import WhyItMatters from '../components/WhyItMatters'
import Comparison from '../components/Comparison'
import About from '../components/About'
import FinalCTA from '../components/FinalCTA'
import PageHero from '../components/PageHero'

export default function WhyHeadPro() {
  return (
    <>
      <PageHero
        eyebrow="Why HeadPro"
        title="The case for making it a daily habit."
        copy="Hygiene is personal. Your helmet should be too — here's why HeadPro belongs in every ride."
        image="/images/ladakh-mountains.jpg"
      />
      <WhyItMatters hideIntro />
      <Comparison />
      <About />
      <FinalCTA />
    </>
  )
}
