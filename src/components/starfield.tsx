const WIDTH = 1600
const HEIGHT = 1000

/** Repeatable pseudo-random numbers, so every build draws the same sky. */
function createRandom(seed: number) {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
}

const random = createRandom(4242)

/** One path of dots per star size keeps the whole sky to three shapes. */
const layers = [
  { count: 170, size: 1.3, opacity: 0.4 },
  { count: 55, size: 2, opacity: 0.6 },
  { count: 14, size: 2.8, opacity: 0.85 },
].map(({ count, ...layer }) => ({
  ...layer,
  path: Array.from(
    { length: count },
    () =>
      `M${Math.round(random() * WIDTH)} ${Math.round(random() * HEIGHT)}h.01`
  ).join(""),
}))

const twinkles = Array.from({ length: 9 }, (_, index) => ({
  left: `${Math.round(random() * 96) + 2}%`,
  top: `${Math.round(random() * 90) + 4}%`,
  animationDelay: `${(index * -0.9).toFixed(1)}s`,
}))

/** The fixed night sky behind the page. Purely decorative. */
export function Starfield() {
  return (
    <div aria-hidden className="sky">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
        className="size-full"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
      >
        {layers.map((layer) => (
          <path
            key={layer.size}
            d={layer.path}
            strokeWidth={layer.size}
            opacity={layer.opacity}
          />
        ))}
      </svg>
      {twinkles.map((style, index) => (
        <span key={index} className="twinkle" style={style} />
      ))}
      <span className="shooting-star" />
    </div>
  )
}
