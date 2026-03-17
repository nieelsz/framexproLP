'use client'
import Image from 'next/image'
import { useState } from 'react'

function BeforeAfter({ beforeSrc, afterSrc }) {
  const [value, setValue] = useState(50)
  return (
    <div className="ba">
      <div className="ba-inner">
        <Image src={beforeSrc} alt="Antes" fill sizes="(max-width: 900px) 100vw, 360px" style={{ objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, width: `${value}%`, overflow: 'hidden' }}>
          <Image src={afterSrc} alt="Depois" fill sizes="(max-width: 900px) 100vw, 360px" style={{ objectFit: 'cover' }} />
        </div>
      </div>
      <input className="ba-slider" type="range" min="0" max="100" value={value} onChange={e => setValue(Number(e.target.value))} />
      <div className="ba-labels"><span>Antes</span><span>Depois</span></div>
    </div>
  )
}

export default function PricingSection() {
  const plans = [
    {
      key: 'starter',
      name: 'Starter',
      photos: '10 fotos',
      price: 'R$149',
      perPhoto: 'R$14,90/foto',
      audience: 'Para testar e padronizar um produto/categoria',
      output: 'Padrão visual + fundo profissional',
      note: 'Ideal para testar',
      features: [
        '10 imagens transformadas com IA',
        'Entrega em até 48h',
        'Fundo profissional',
        'Iluminação e cores otimizadas',
        '1 revisão por foto'
      ],
      before: '/images/antes.jpg',
      after: '/images/depois.png'
    },
    {
      key: 'pro',
      name: 'Pro',
      photos: '25 fotos',
      price: 'R$299',
      perPhoto: 'R$11,96/foto',
      savings: 'economiza 20%',
      audience: 'Para catálogo recorrente e feed consistente',
      output: 'Versões para feed + stories',
      note: 'Melhor custo-benefício',
      featured: true,
      features: [
        '25 imagens transformadas com IA',
        'Entrega em até 48h',
        'Fundo profissional + variações',
        'Iluminação, cores e composição',
        '2 revisões por foto',
        'Versão para feed + stories'
      ],
      before: '/images/antes2.jpg',
      after: '/images/depois2.png'
    },
    {
      key: 'business',
      name: 'Business',
      photos: '60 fotos',
      price: 'R$599',
      perPhoto: 'R$9,98/foto',
      savings: 'economiza 33%',
      audience: 'Para lojas, cardápios completos e marketplaces',
      output: 'Pacote completo + atendimento prioritário',
      note: 'Para lojas e cardápios completos',
      features: [
        '60 imagens transformadas com IA',
        'Entrega em até 72h',
        'Fundo profissional + variações',
        'Iluminação, cores e composição',
        'Revisões ilimitadas',
        'Versão para feed + stories + marketplace',
        'Atendimento prioritário'
      ],
      before: '/images/antes3.jpeg',
      after: '/images/depois3.jpeg'
    }
  ]

  return (
    <div className="pricing-grid">
      {plans.map((p) => (
        <div key={p.name} className={`plan pricing-plan pricing-plan--${p.key}${p.featured ? ' pricing-plan-featured' : ''}`}>
          {p.featured && <div className="pricing-badge">✦ MAIS ESCOLHIDO</div>}
          <div className="pricing-head">
            <div className="pricing-kicker">{p.name}</div>
            <div className="pricing-pill">{p.photos}</div>
          </div>
          <div className="plan-body">
            <div className="pricing-price">
              <div className="pricing-value">{p.price}</div>
              <div className="pricing-per">
                <span>{p.perPhoto}</span>
                {p.savings ? <span className="pricing-save"> · {p.savings}</span> : null}
              </div>
            </div>
                  <div className="pricing-mini">
                    <div className="pricing-mini-row"><span className="pricing-mini-k">Para quem:</span> {p.audience}</div>
                    <div className="pricing-mini-row"><span className="pricing-mini-k">Você recebe:</span> {p.output}</div>
                  </div>
            <BeforeAfter beforeSrc={p.before} afterSrc={p.after} />
            <div className="pricing-divider" />
            <div className="features pricing-features">
              {p.features.map(f => (<div key={f} className="pricing-feature"><span className="pricing-dot">◆</span>{f}</div>))}
            </div>
            <div className="pricing-footer">
              <a href="#contato" className="btn-primary">Começar</a>
              <div className="pricing-note">{p.note}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
