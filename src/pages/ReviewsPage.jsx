import Reviews from '../components/Reviews'
import FinalCTA from '../components/FinalCTA'
import PageHero from '../components/PageHero'

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Rider Stories"
        title="10,000+ riders. One shared relief."
        copy="From Rapido hops in Bengaluru to Ladakh highways — here's what riders feel the moment they slip on HeadPro."
        image="/images/night-ride.jpg"
      />
      <Reviews hideIntro />
      <FinalCTA />
    </>
  )
}
