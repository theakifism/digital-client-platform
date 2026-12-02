import Link from 'next/link'
import { BRAND } from '@/lib/brand'
import './ui3d.css'
import './home.css'
import './depth.css'
import DepthTilt from './depth-tilt'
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
          <Link href="/login" className="button secondary home-head-login">Client login</Link>
        </header>

        <section className="home-hero">
          <div className="home-copy">
            <h1>Your business card, <span className="home-grad">online and always up to date.</span></h1>
            <p className="home-lead">
              One link that opens your digital card: call, WhatsApp, email and directions in one tap, and people can save your contact in seconds.
            </p>
            <div className="home-buttons">
              <Link href="/login" className="button">Client login</Link>
              <Link href="/contact" className="button secondary">Request a card</Link>
              <Link href={`/${SAMPLE}`} className="home-sample">See a sample card</Link>
            </div>
          </div>

          {/* A decorative stack of cards in 3D. It shows no real data. */}
          <DepthTilt className="home-visual">
            <div className="stage">
              <div className="layer l3" />
              <div className="layer l2" />
              <div className="layer l1">
                <div className="mini-top"><span className="mini-avatar" /><span className="mini-lines"><i /><i /></span></div>
                <div className="mini-actions"><span /><span /><span /><span /></div>
                <div className="mini-save" />
              </div>
              <div className="d-obj ob-a" style={{ ['--c1' as string]: '#6d3dff', ['--c2' as string]: '#ff6fb5' }}><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg></div>
              <div className="d-obj ob-b" style={{ ['--c1' as string]: '#3f5bf0', ['--c2' as string]: '#38bdf8' }}><svg viewBox="0 0 24 24"><path d="M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h2 M18 14h2 M14 18h2 M18 18h2" /></svg></div>
              <div className="d-obj ob-c" style={{ ['--c1' as string]: '#e0359a', ['--c2' as string]: '#7c3aed' }}><svg viewBox="0 0 24 24"><path d="M3 6h18v12H3z M3 7l9 6 9-6" /></svg></div>
              <div className="chip chip-a">Contact saved</div>
              <div className="chip chip-b">1 tap to call</div>
            </div>
          </DepthTilt>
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
