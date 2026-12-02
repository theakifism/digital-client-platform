import Link from 'next/link'
import { BRAND } from '@/lib/brand'
import './ui3d.css'
import './theme.css'
import './home.css'
import './depth.css'
import './hero3d.css'
import HeroScene from './hero-scene'
import HomeStory from './home-story'
import PageDepth from './page-depth'
import DeckStory from './deck-story'
import StepsStory from './steps-story'
import HomeCta from './home-cta'

const SAMPLE = process.env.NEXT_PUBLIC_SAMPLE_CARD || 'demo-card'

export default function HomePage() {
  return (
    <div className="ui3d">
      <PageDepth />
      <main className="home">
        <header className="home-head">
          <span className="logo-chip">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={BRAND.logo} alt={BRAND.name} width={BRAND.logoWidth} height={BRAND.logoHeight} />
          </span>
          <nav className="home-nav" aria-label="Main">
            <a href="#how" className="home-nav-link">How it works</a>
            <Link href="/contact" className="home-nav-link">Request a card</Link>
            <Link href="/login" className="button home-head-login">Client login</Link>
          </nav>
        </header>

        <section className="home-hero">
          <div className="home-copy">
            <p className="home-eyebrow">Digital business cards</p>
            <h1>Your business card, <span className="home-grad">online and always up to date.</span></h1>
            <p className="home-lead">
              One link that opens your digital card: call, WhatsApp, email and directions in one tap, and people can save your contact in seconds.
            </p>
            <div className="home-buttons">
              <Link href="/contact" className="button">Request a card</Link>
              <Link href="/login" className="button secondary">Client login</Link>
              <Link href={`/${SAMPLE}`} className="home-sample">See a sample card</Link>
            </div>
          </div>

          <HeroScene />
        </section>

        <HomeStory />

        <DeckStory />

        <StepsStory />

        <HomeCta />

        <footer className="home-footer">
          <span className="muted">{BRAND.name}</span>
          <Link href="/privacy">Privacy</Link>
        </footer>
      </main>
    </div>
  )
}
