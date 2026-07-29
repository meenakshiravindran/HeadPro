const photos = [
  '/images/night-ride.jpg',
  '/images/commuter.jpg',
  '/images/rider-profile.jpg',
  '/images/biketaxi.jpg',
  '/images/ladakh.jpg',
  '/images/tourist-scooter.jpg',
]

export default function ReviewArt({ index = 0 }) {
  const src = photos[index % photos.length]
  return (
    <div className="review-art-photo">
      <img src={src} alt="" loading="lazy" />
    </div>
  )
}
