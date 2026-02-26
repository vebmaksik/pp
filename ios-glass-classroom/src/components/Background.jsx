import { useBackgrounds } from "../context/BackgroundContext"

export default function Background() {
  const { blobs } = useBackgrounds()

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {blobs.map((b, i) => (
        <div
          key={i}
          style={{
            position: "fixed", // Меняем absolute на fixed
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: `${b.size || 30}vmin`,
            height: `${b.size || 30}vmin`,
            backgroundColor: b.color || '#7c3aed',
            opacity: b.opacity || 0.25,
            borderRadius: b.type === 'circle' ? '50%' : `${b.borderRadius || 0}%`,
            transform: "translate(-50%, -50%)",
            filter: "blur(40px)", // Увеличиваем blur до 40px как в BackgroundRenderer
            zIndex: -20,
            pointerEvents: 'none'
          }}
        />
      ))}
    </div>
  )
}