import './ReviewFacts.css'

type ReviewFactsProps = {
  title: string
  rating: number
  director?: string | null
  duration?: number | null
  ageRating?: number | null
  actors?: string | null
}

export default function ReviewFacts({
  title,
  rating,
  director,
  duration,
  ageRating,
  actors,
}: ReviewFactsProps) {
  return (
    <div className="review-facts">
      <h2>Om filmen</h2>

      <p>
        <strong>🎞️ Filmtittel:</strong> {title}
      </p>

      <p>
        <strong>🎲 Terningkast:</strong>{' '}
        <span className="review-rating">{['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'][rating - 1]}</span> (
        {rating}/6)
      </p>

      <p>
        <strong>🎬 Regissør:</strong> {director}
      </p>

      <p>
        <strong>⏱️ Varighet:</strong> {duration} minutter
      </p>

      <p>
        <strong>Aldersgrense:</strong> {ageRating} år
      </p>

      <p>
        <strong>⭐ Hovedrolleinnehavere:</strong> {actors}
      </p>
    </div>
  )
}
