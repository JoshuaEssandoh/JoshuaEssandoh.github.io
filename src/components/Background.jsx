import { useEffect, useState } from "react"

function makeStars() {
  const count = Math.ceil(window.innerWidth * window.innerHeight / 8000)
  return Array.from({ length: count }, () => ({
    left: Math.random() * 100 + "%",
    top: Math.random() * 100 + "%",
    width: 1 + Math.random() * 2,
    animationDuration: 2 + Math.random() * 4 + "s",
    animationDelay: -Math.random() * 5 + "s",
  }))
}

export function Background() {
  const [stars, setStars] = useState(makeStars)

  useEffect(() => {
    const resize = () => setStars(makeStars())
    window.addEventListener("resize", resize)
    return () => window.removeEventListener("resize", resize)
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="cursor-glow absolute inset-0" />
      {stars.map((style, i) => <span key={i} className="star" style={style} />)}
      {[22, 48, 77, 105].map((left, i) => (
        <span key={left} className="meteor" style={{
          left: left + "%",
          top: i * 9 + "%",
          animationDelay: i * 1.7 + "s",
          animationDuration: 6 + i * 0.8 + "s",
        }} />
      ))}
    </div>
  )
}
