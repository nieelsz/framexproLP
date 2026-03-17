export default function FaqSection() {
  const items = [
    {
      q: 'Em quanto tempo vocês entregam?',
      a: 'Starter e Pro: até 48h. Business: até 72h. Se precisar de prioridade, dá para combinar pelo WhatsApp.'
    },
    {
      q: 'Preciso mandar fotos profissionais?',
      a: 'Não. Você pode enviar fotos feitas no celular. A transformação parte da sua imagem original e melhora iluminação, fundo e composição.'
    },
    {
      q: 'Vocês fazem antes/depois com o mesmo produto?',
      a: 'Sim. A ideia é manter o produto fiel e melhorar o contexto visual. Quando necessário, pedimos referências para manter consistência.'
    },
    {
      q: 'Posso pedir ajustes?',
      a: 'Sim. O número de revisões depende do plano, e você pode pedir ajustes de fundo, recorte, cor e estilo.'
    },
    {
      q: 'Serve para iFood, marketplace e Instagram?',
      a: 'Sim. As imagens saem prontas para uso em feed e anúncios. No Business, incluímos também versão pensada para marketplace.'
    }
  ]

  return (
    <div className="faq">
      {items.map((it) => (
        <details key={it.q} className="faq-item">
          <summary className="faq-q">{it.q}</summary>
          <div className="faq-a">{it.a}</div>
        </details>
      ))}
    </div>
  )
}
