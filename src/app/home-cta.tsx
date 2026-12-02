import Link from 'next/link'
import DepthTilt from './depth-tilt'

const SAMPLE = process.env.NEXT_PUBLIC_SAMPLE_CARD || 'demo-card'

// Closing call to action: a floating card whose text and buttons sit at different depths and lean toward the mouse.
export default function HomeCta() {
  return (
    <section aria-labelledby="cta-title">
      <DepthTilt className="d-cta-stage" decorative={false}>
        <div className="d-cta-card">
          <h2 id="cta-title">Ready for your own card?</h2>
          <p>Ask our team. We set it up and send you your link.</p>
          <div className="d-cta-buttons">
            <Link href="/contact" className="button">Request a card</Link>
            <Link href={`/${SAMPLE}`} className="button secondary">See a sample card</Link>
          </div>
        </div>
      </DepthTilt>
    </section>
  )
}
