import Image from 'next/image'
import PricingSection from '../components/PricingSection'
import FaqSection from '../components/FaqSection'
import ProofSection from '../components/ProofSection'
import './globals.css'

export default function Page() {
  return (
    <>
      <nav>
        <div className="logo">Framex<span>Pro</span></div>
        <div className="nav-links">
          <a href="#segmentos">Segmentos</a>
          <a href="#provas">Provas</a>
          <a href="#precos">Preços</a>
          <a href="#processo">Processo</a>
          <a href="#faq">FAQ</a>
          <a href="#contato" className="nav-cta">Falar agora</a>
        </div>
      </nav>

      <section className="hero">
        <div className="container hero-inner">
        <div>
          <div className="hero-badge"><span className="badge-dot"></span> Inteligência Artificial Aplicada</div>
          <h1>Fotos comuns.<br />Resultados <span className="highlight" style={{ color: 'var(--accent)', fontStyle: 'italic' }}>extraordinários.</span></h1>
          <p className="hero-sub">Transformamos qualquer foto de produto — comida, roupa, joias, móveis — em imagens profissionais de alto impacto usando IA.</p>
          <div className="hero-actions">
            <a href="#contato" className="btn-primary">Quero transformar meus produtos</a>
            <a href="#precos" className="btn-ghost">Ver planos</a>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: 420, aspectRatio: '4/5', borderRadius: 20, overflow: 'hidden', border: '1px solid var(--border2)' }}>
            <Image
              src="/images/Gemini_Generated_Image_wyua19wyua19wyua.png"
              alt="Exemplo de foto de produto otimizada"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 420px"
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
        </div>
      </section>

      <section className="section" id="segmentos">
        <div className="container">
          <div className="section-label">Segmentos</div>
          <h2>Feito para quem precisa vender</h2>
          <p className="hero-sub">O mesmo padrão visual funciona no iFood, no Instagram, na loja online e em marketplaces.</p>
          <div className="pricing-grid">
            <div className="plan">
              <div className="plan-head"><span className="plan-title">Restaurantes</span></div>
              <div className="plan-body"><div className="features">Cardápios, combos, delivery, anúncios e vitrines.</div></div>
            </div>
            <div className="plan">
              <div className="plan-head"><span className="plan-title">Moda</span></div>
              <div className="plan-body"><div className="features">E-commerce, coleções, catálogo e feed com consistência.</div></div>
            </div>
            <div className="plan">
              <div className="plan-head"><span className="plan-title">Joias & Acessórios</span></div>
              <div className="plan-body"><div className="features">Detalhe, brilho e fundo profissional para conversão.</div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="provas">
        <div className="container">
          <div className="section-label">Provas</div>
          <h2>Resultados que viram rotina</h2>
          <p className="hero-sub">Sem estúdio, sem refoto e com padrão visual consistente para vender mais no feed e nos marketplaces.</p>
          <ProofSection />
        </div>
      </section>

      <section className="section pricing" id="precos">
        <div className="container">
          <div className="section-label">Planos pensados para você</div>
          <h2>Planos</h2>
          <p className="hero-sub">Escolha um pacote conforme a sua demanda. Todos incluem IA e otimização de conversão.</p>
          <PricingSection />
        </div>
      </section>

      <section className="section" id="processo">
        <div className="container">
          <div className="section-label">Como funciona</div>
          <h2>Simples assim</h2>
          <div className="hero-sub">Do WhatsApp até as fotos prontas em 3 passos.</div>
          <div className="pricing-grid">
            <div className="plan">
              <div className="plan-head"><span className="plan-title">01</span></div>
              <div className="plan-body"><div className="features">Você envia as fotos pelo WhatsApp.</div></div>
            </div>
            <div className="plan">
              <div className="plan-head"><span className="plan-title">02</span></div>
              <div className="plan-body"><div className="features">Transformamos com IA e direção de arte.</div></div>
            </div>
            <div className="plan">
              <div className="plan-head"><span className="plan-title">03</span></div>
              <div className="plan-body"><div className="features">Você recebe e publica em até 48h.</div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section contact" id="contato">
        <div className="container">
          <div className="section-label">Fale com a gente</div>
          <h2>Contato</h2>
          <div className="contact-grid" style={{ gridTemplateColumns: '1fr' }}>
            <div className="plan">
              <div className="plan-head"><span className="plan-title">WhatsApp</span></div>
              <div className="plan-body">
                <a href="https://wa.me/5567820908000" className="btn-primary">Falar no WhatsApp agora</a>
                <div className="features">✓ Avaliação gratuita · ✓ Entrega em 48h · ✓ Sem contrato</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container">
          <div className="section-label">Dúvidas</div>
          <h2>FAQ</h2>
          <FaqSection />
        </div>
      </section>

      <footer>
        <div className="logo">Framex<span style={{ color: 'var(--accent)' }}>Pro</span></div>
        <p>
          © 2026 Framex Pro · Transformação visual com Inteligência Artificial ·{' '}
          <a href="https://www.8ightdigital.com.br/" target="_blank" rel="noopener noreferrer">Desenvolvido por Eight Digital</a>
        </p>
        <span className="phone">+55 67 8209-0800</span>
      </footer>
      <a className="sticky-cta" href="https://wa.me/5567820908000" target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
    </>
  )
}
