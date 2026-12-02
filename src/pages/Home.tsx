import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import TestimonialCard from '../components/TestimonialCard'
import '../styles/header.css'
import '../styles/hero.css'
import '../styles/solution.css'
import '../styles/testimonials.css'
import '../styles/pricing.css'
import '../styles/contact.css'
import '../styles/footer.css'

type ContactStatus = 'idle' | 'sending' | 'success' | 'error'

const solutions = [
  {
    number: '01',
    title: 'Produto Vencedor',
    description: 'Ideia matadora: nosso time já participou de eventos de inovação e transforma boas ideias em soluções com potencial.',
    dark: true,
  },
  {
    number: '02',
    title: 'Plano de vendas',
    description: 'Conecte o planejamento à rotina e encontre um jeito mais claro de organizar suas próximas vendas.',
  },
  {
    number: '03',
    title: 'Análise de mercado',
    description: 'Transforme informação em perspectiva para dar o próximo passo com mais confiança.',
  },
]

const testimonials = [
  {
    name: 'Ellon Ma',
    role: 'CEO BING CHILLING',
    text: 'A NovaDireção nos ajudou a organizar nossas ideias e enxergar novas oportunidades para crescer.',
    image: '/assets/images/ellon-avatar.svg',
    stars: 5,
  },
  {
    name: 'Ryan Gosling',
    role: 'Agrônomo',
    text: 'Encontramos uma parceria que entende nossas necessidades e transforma planejamento em resultados.',
    image: '/assets/images/ryan-avatar.svg',
    stars: 5,
  },
  {
    name: 'Regina Miles',
    role: 'Designer',
    text: 'Uma experiência simples, clara e feita para quem precisa dar o próximo passo com confiança.',
    image: '/assets/images/regina-avatar.svg',
    stars: 4,
  },
]

const plans = [
  {
    name: 'Básico',
    description: 'Baixe a ferramenta e comece a utilizar agora.',
    price: 'Grátis',
    period: 'Para começar',
    features: ['Com anúncios', 'Até 10 produtos por dia', 'Recursos essenciais'],
  },
  {
    name: 'Premium',
    description: 'Para quem deseja utilizar nossa ferramenta por completo.',
    price: 'R$ 19,90',
    period: '/mês',
    features: ['Sem interrupção de anúncios', 'Utilize quantas vezes quiser', 'Todos os produtos da plataforma'],
    featured: true,
  },
  {
    name: 'Empresarial',
    description: 'Utilize nossa solução na sua empresa e amplie seus resultados.',
    price: 'R$ 12,90',
    period: '/mês por dev',
    features: ['Com anúncios', 'Até 10 produtos por dia', 'Recursos para equipes'],
  },
]

export default function Home() {
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [contactStatus, setContactStatus] = useState<ContactStatus>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    const html = document.querySelector('html')
    if (html) html.style.overflow = showMobileMenu ? 'hidden' : 'auto'
    return () => {
      if (html) html.style.overflow = 'auto'
    }
  }, [showMobileMenu])

  function closeMenu() {
    setShowMobileMenu(false)
  }

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setContactStatus('sending')
    setStatusMessage('')

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, message }),
      })

      const body = await response.json()
      if (!response.ok) throw new Error(body.error ?? 'Não foi possível enviar sua mensagem.')

      setContactStatus('success')
      setStatusMessage('Mensagem enviada! Obrigada pelo contato.')
      setEmail('')
      setMessage('')
    } catch (error) {
      setContactStatus('error')
      setStatusMessage(error instanceof Error ? error.message : 'Erro ao enviar mensagem. Tente novamente.')
    }
  }

  return (
    <>
      <header className="site-header">
        <nav className="container nav-content" aria-label="Navegação principal">
          <a className="brand" href="#home" onClick={closeMenu}>NovaDireção<span>.</span></a>

          <div className="desktop-only nav-links">
            <a href="#solutions">Soluções</a>
            <a href="#testimonials">Depoimentos</a>
            <a href="#pricing">Preços</a>
            <a href="#contact">Contato</a>
          </div>

          <div className="desktop-only nav-actions">
            <a className="login-link" href="#contact">Login</a>
            <a className="nav-cta" href="#contact">Cadastre-se</a>
          </div>

          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={showMobileMenu ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={showMobileMenu}
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            {showMobileMenu ? <span className="close-symbol">×</span> : <span className="hamburger"><i /><i /></span>}
          </button>
        </nav>

        {showMobileMenu && (
          <div className="mobile-menu-content">
            <div className="mobile-menu-top">
              <a className="brand" href="#home" onClick={closeMenu}>NovaDireção<span>.</span></a>
              <button type="button" className="mobile-close" onClick={closeMenu} aria-label="Fechar menu">×</button>
            </div>
            <p className="menu-eyebrow">EXPLORE</p>
            <ul>
              <li><a href="#home" onClick={closeMenu}><small>01</small>Home</a></li>
              <li><a href="#solutions" onClick={closeMenu}><small>02</small>Soluções</a></li>
              <li><a href="#pricing" onClick={closeMenu}><small>03</small>Preços</a></li>
              <li><a href="#testimonials" onClick={closeMenu}><small>04</small>Depoimentos</a></li>
              <li><a href="#contact" onClick={closeMenu}><small>05</small>Contato</a></li>
            </ul>
            <a className="menu-login" href="#contact" onClick={closeMenu}>Login ↗</a>
            <a className="nav-cta menu-cta" href="#contact" onClick={closeMenu}>Cadastre-se</a>
            <p className="menu-footer">PARCEIROS PARA IR MAIS LONGE</p>
          </div>
        )}
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">MENOS LIMITES. MAIS POSSIBILIDADES.</p>
              <h1>Uma solução.<br />O seu próximo<br />grande passo.</h1>
              <p className="hero-description">Você sabe que, para alcançar o sucesso, é fundamental ter parceiros que te impulsionem a ir mais longe.</p>
              <div className="hero-actions">
                <a className="nav-cta" href="#contact">Cadastre-se</a>
                <a className="text-link" href="#solutions">Conheça as soluções&nbsp; ↗</a>
              </div>
              <div className="hero-note">
                <span>FEITO PARA QUEM QUER IR ALÉM</span>
                <i />
              </div>
            </div>

            <div className="dashboard-panel" aria-label="Painel ilustrativo de soluções">
              <p className="panel-eyebrow">SEU NEGÓCIO, EM MOVIMENTO</p>
              <h2>Tudo conectado.<br />Tudo no seu ritmo.</h2>
              <div className="dashboard-card">
                <h3>Visão geral</h3>
                <p>Organize. Acompanhe. Evolua.</p>
                <div className="dashboard-steps">
                  <div><small>01</small><strong>Planejamento</strong></div>
                  <div><small>02</small><strong>Análise</strong></div>
                  <div className="step-active"><small>03</small><strong>Resultados</strong></div>
                </div>
                <p className="dashboard-caption">Sua próxima conquista começa aqui</p>
                <div className="progress-list"><i /><i /><i /></div>
              </div>
            </div>
          </div>
        </section>

        <section id="solutions" className="solutions-section">
          <div className="container">
            <div className="section-heading solutions-heading">
              <div>
                <p className="eyebrow">01 / SOLUÇÕES</p>
                <h2>Sob medida<br />para você.</h2>
              </div>
              <p>Inovação é com a gente! Veja tudo que você pode ganhar com nossos serviços.</p>
            </div>
            <div className="solution-grid">
              {solutions.map((solution) => (
                <Card className={`solution-card ${solution.dark ? 'solution-card-dark' : ''}`} key={solution.number}>
                  <div className="card-topline"><span>{solution.number}</span><span className="arrow">↗</span></div>
                  <h3>{solution.title}</h3>
                  <p>{solution.description}</p>
                  <a href="#contact">Explorar solução&nbsp; ↗</a>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="testimonials-section">
          <div className="container">
            <p className="eyebrow eyebrow-lime">02 / QUEM CONHECE, CONTA</p>
            <h2>Cada cliente importa.</h2>
            <div className="testimonial-grid">
              {testimonials.map((person) => (
                <TestimonialCard
                  key={person.name}
                  name={person.name}
                  role={person.role}
                  text={person.text}
                  image={person.image}
                  stars={person.stars}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="pricing-section">
          <div className="container">
            <div className="pricing-heading">
              <p className="eyebrow">03 / PLANOS E PREÇOS</p>
              <h2>Um plano para<br />cada próximo passo.</h2>
            </div>
            <div className="pricing-grid">
              {plans.map((plan) => (
                <Card className={`pricing-card ${plan.featured ? 'pricing-card-featured' : ''}`} key={plan.name}>
                  {plan.featured && <div className="plan-bonus">1º MÊS GRÁTIS</div>}
                  <div className="plan-intro"><h3>{plan.name}</h3><p>{plan.description}</p></div>
                  <div className="plan-price"><strong>{plan.price}</strong><span>{plan.period}</span></div>
                  <a className={plan.featured ? 'plan-button plan-button-dark' : 'plan-button'} href="#contact">Escolher plano</a>
                  <span className="plan-divider" />
                  <ul>
                    {plan.features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}
                  </ul>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">04 / VAMOS CONVERSAR</p>
              <h2>O próximo passo<br />começa com<br />um olá.</h2>
              <p>Orçamento, dúvida técnica ou uma boa ideia? Vamos conversar.</p>
            </div>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <label htmlFor="contact-email">Seu melhor Email</label>
              <input
                id="contact-email"
                type="email"
                placeholder="voce@empresa.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                maxLength={254}
              />
              <label htmlFor="contact-message">Como posso ajudar?</label>
              <textarea
                id="contact-message"
                placeholder="Conte sobre sua dúvida ou projeto…"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                required
                maxLength={3000}
                rows={5}
              />
              <Button text={contactStatus === 'sending' ? 'Enviando...' : 'Enviar mensagem'} type="submit" disabled={contactStatus === 'sending'} />
              {statusMessage && <p className={`form-status ${contactStatus}`} role="status">{statusMessage}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand-block">
            <a className="brand footer-brand" href="#home">NovaDireção<span>.</span></a>
            <p>Parceiros para ir mais longe.</p>
          </div>
          <div className="footer-column"><h3>Empresa</h3><a href="#solutions">Sobre nós</a><a href="#contact">Faça parte do time</a><a href="#contact">Blog</a></div>
          <div className="footer-column"><h3>Funcionalidades</h3><a href="#solutions">Marketing</a><a href="#solutions">Análise de dados</a><a href="#solutions">Boot discord</a></div>
          <div className="footer-column"><h3>Recursos</h3><a href="#contact">IOS &amp; Android</a><a href="#contact">Teste a Demo</a><a href="#testimonials">Clientes</a><a href="#contact">API</a></div>
        </div>
        <div className="container footer-bottom"><span>Feito com carinho na aula de Programação Web.</span><span>© 2026 NovaDireção</span></div>
      </footer>
    </>
  )
}
