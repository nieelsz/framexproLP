import Image from 'next/image'

export default function ProofSection() {
  const proofs = [
    { label: 'Entrega', value: '48h' },
    { label: 'Foco', value: 'Conversão' },
    { label: 'Aplicação', value: 'iFood + Loja + Insta' }
  ]

  const testimonials = [
    {
      quote: 'Subimos as fotos novas e a vitrine ficou com cara de marca grande. Deu muito mais confiança.',
      meta: 'Moda · E-commerce'
    },
    {
      quote: 'No iFood a diferença é gritante. As imagens chamam clique e o cardápio fica muito mais “vendável”.',
      meta: 'Restaurante · Delivery'
    },
    {
      quote: 'Fechamos um padrão visual e agora tudo sai consistente, sem depender de estúdio nem refoto.',
      meta: 'Cosméticos · Instagram'
    }
  ]

  const gallery = [
    { src: '/images/depois.png', alt: 'Resultado (depois)' },
    { src: '/images/depois2.png', alt: 'Resultado (depois 2)' },
    { src: '/images/depois3.jpeg', alt: 'Resultado (depois 3)' }
  ]

  return (
    <div className="proof">
      <div className="proof-stats">
        {proofs.map(p => (
          <div key={p.label} className="proof-stat">
            <div className="proof-value">{p.value}</div>
            <div className="proof-label">{p.label}</div>
          </div>
        ))}
      </div>

      <div className="proof-grid">
        <div className="proof-gallery">
          {gallery.map((g) => (
            <div key={g.src} className="proof-img">
              <Image src={g.src} alt={g.alt} fill sizes="(max-width: 900px) 100vw, 33vw" style={{ objectFit: 'cover' }} />
            </div>
          ))}
        </div>
        <div className="proof-quotes">
          {testimonials.map(t => (
            <div key={t.meta} className="proof-quote">
              <div className="proof-quote-text">“{t.quote}”</div>
              <div className="proof-quote-meta">{t.meta}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
