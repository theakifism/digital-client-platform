import ScrollStory from './scroll-story'

// "What you get" as a deck of four 3D cards. Scrolling flips the front card up and away, and the next one comes forward.
const FEATURES = [
  { title: 'A digital card', text: 'with your photo, details and one-tap buttons.', icon: 'M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z M8 11h.01 M13 10h5 M13 14h5' },
  { title: 'One personal link and QR code', text: 'to share on WhatsApp, social media or print anywhere.', icon: 'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h2 M18 14h2 M14 18h2 M18 18h2' },
  { title: 'Save to contacts', text: 'so people never lose your number.', icon: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M5 20c.8-3.4 3.6-5 7-5s6.2 1.6 7 5' },
  { title: 'Easy updates', text: 'Change your details any time and the card updates for everyone.', icon: 'M20 12a8 8 0 1 1-2.3-5.7 M20 4v5h-5' },
]

export default function DeckStory() {
  return (
    <section aria-labelledby="deck-title">
      <h2 id="deck-title">What you get</h2>
      <ScrollStory scenes={FEATURES.length} className="d-story d-deck">
        <div className="d-stage solo">
          <ul className="d-deck-stack">
            {FEATURES.map((f) => (
              <li key={f.title} className="d-fcard">
                <span className="d-ficon">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={f.icon} /></svg>
                </span>
                <strong className="d-ftitle">{f.title}</strong>
                <span className="d-ftext">{f.text}</span>
              </li>
            ))}
          </ul>
          <div className="d-dots" aria-hidden="true">
            {FEATURES.map((f) => <i key={f.title} />)}
          </div>
        </div>
      </ScrollStory>
    </section>
  )
}
