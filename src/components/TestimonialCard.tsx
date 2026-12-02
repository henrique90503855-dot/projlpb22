interface TestimonialCardProps {
  name: string
  role: string
  text: string
  image: string
  stars: number
}

export default function TestimonialCard({
  name,
  role,
  text,
  image,
  stars,
}: TestimonialCardProps) {
  const safeStars = Math.max(0, Math.min(5, Math.floor(stars)))

  return (
    <article className="testimonial-card">
      <span className="quote-mark" aria-hidden="true">“</span>
      <p className="testimonial-copy">{text}</p>
      <div className="testimonial-person">
        <img src={image} alt={`Foto de ${name}`} />
        <div>
          <strong>{name}</strong>
          <small>{role}</small>
          <span className="testimonial-stars" aria-label={`${safeStars} de 5 estrelas`}>
            {'★'.repeat(safeStars)}{'☆'.repeat(5 - safeStars)}
          </span>
        </div>
      </div>
    </article>
  )
}
