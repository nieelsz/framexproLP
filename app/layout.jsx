export const metadata = {
  title: {
    default: 'Framex Pro',
    template: '%s · Framex Pro'
  },
  description: 'Transformamos fotos comuns de produto em imagens profissionais de alto impacto usando IA. Entrega rápida, planos por volume e suporte via WhatsApp.',
  keywords: ['foto de produto', 'IA', 'inteligência artificial', 'e-commerce', 'iFood', 'restaurante', 'foto profissional', 'marketplace'],
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: 'Framex Pro',
    description: 'Fotos comuns. Resultados extraordinários. Transforme suas imagens de produto com IA.',
    type: 'website',
    locale: 'pt_BR'
  },
  icons: {
    icon: '/favicon.svg'
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
