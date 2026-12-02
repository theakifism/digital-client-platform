import ScrollStory from './scroll-story'

// "How it works" as three blocks that rise out of the depth, one after another, into a staircase.
const STEPS = [
  'Ask for your card. Our team sets it up for you.',
  'We send you a link and your login.',
  'Add your photo and details, then share your link.',
]

export default function StepsStory() {
  return (
    <section aria-labelledby="steps-title">
      <h2 id="steps-title">How it works</h2>
      <ScrollStory scenes={STEPS.length} className="d-story d-steps">
        <div className="d-stage solo">
          <ol className="d-steps-world">
            {STEPS.map((text, i) => (
              <li key={text} className="d-step">
                <span className="d-step-no">{i + 1}</span>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </ScrollStory>
    </section>
  )
}
