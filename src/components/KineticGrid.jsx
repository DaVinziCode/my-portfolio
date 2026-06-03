import { useEffect, useRef } from 'react'

export default function KineticGrid() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const SPACING = 44
    const INFLUENCE = 180
    const MAX_SHIFT = 22
    const EASE = 0.12

    const pointer = {
      tx: window.innerWidth / 2,
      ty: window.innerHeight / 2,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      active: false,
    }

    const onMove = (e) => {
      pointer.tx = e.clientX
      pointer.ty = e.clientY
      pointer.active = true
    }
    const onLeave = () => { pointer.active = false }
    const onTouch = (e) => {
      if (e.touches && e.touches[0]) {
        pointer.tx = e.touches[0].clientX
        pointer.ty = e.touches[0].clientY
        pointer.active = true
      }
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseleave', onLeave)
    window.addEventListener('touchmove', onTouch, { passive: true })
    window.addEventListener('touchend', onLeave)

    const draw = () => {
      const w = window.innerWidth
      const h = window.innerHeight

      pointer.x += (pointer.tx - pointer.x) * EASE
      pointer.y += (pointer.ty - pointer.y) * EASE

      ctx.clearRect(0, 0, w, h)

      const cols = Math.ceil(w / SPACING) + 2
      const rows = Math.ceil(h / SPACING) + 2
      const inf2 = INFLUENCE * INFLUENCE

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const gx = i * SPACING
          const gy = j * SPACING

          const dx = gx - pointer.x
          const dy = gy - pointer.y
          const d2 = dx * dx + dy * dy

          let ox = 0
          let oy = 0
          let alpha = 0.18
          let r = 1

          if (d2 < inf2) {
            const d = Math.sqrt(d2) || 0.001
            const falloff = 1 - d / INFLUENCE
            const shift = falloff * MAX_SHIFT
            ox = (dx / d) * shift
            oy = (dy / d) * shift
            alpha = 0.18 + falloff * 0.55
            r = 1 + falloff * 1.8
          }

          ctx.beginPath()
          ctx.arc(gx + ox, gy + oy, r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(99, 102, 241, ${alpha})`
          ctx.fill()
        }
      }

      if (pointer.active) {
        const grad = ctx.createRadialGradient(
          pointer.x, pointer.y, 0,
          pointer.x, pointer.y, INFLUENCE
        )
        grad.addColorStop(0, 'rgba(56, 189, 248, 0.10)')
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(pointer.x, pointer.y, INFLUENCE, 0, Math.PI * 2)
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('touchend', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.85,
      }}
    />
  )
}
