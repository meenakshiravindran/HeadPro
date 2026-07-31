import FAQ from '../components/FAQ'
import FinalCTA from '../components/FinalCTA'
import PageHero from '../components/PageHero'

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Support"
        title="Questions, answered."
        copy="Everything you need to know before your first ride with HeadPro."
        image="/images/urban-rider.jpg"
      />
      <FAQ hideIntro />
      <FinalCTA />
    </>
  )
}
