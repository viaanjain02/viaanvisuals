import './Marquee.css'

const items = [
  '3D composites',
  'cinematic lighting',
  'mobile-first crops',
  'A/B variants',
  '48-hour delivery',
]

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy}>
            {items.map((item, index) => (
              <span className="marquee__item" key={`${copy}-${item}`}>
                {index === 1 ? <em>{item}</em> : item}
                <span className="marquee__dot" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
