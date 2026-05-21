import { useEffect, useState } from 'react'

export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + Math.random() * 15
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(onDone, 400)
          return 100
        }
        return next
      })
    }, 120)
    return () => clearInterval(interval)
  }, [onDone])

  return (
    <div className="loader-screen" id="loader">
      <div className="loader-content">
        <div className="loader-code-text">
          <span className="loader-code-line">const portfolio = {'{'}</span>
          <span className="loader-code-line">&nbsp;&nbsp;loading: true,</span>
          <span className="loader-code-line">&nbsp;&nbsp;status: 'initializing...'</span>
          <span className="loader-code-line">{'};'}</span>
        </div>
        <div className="loader-spinner-wrapper">
          <div className="loader-spinner" />
        </div>
        <div className="loader-progress-wrapper">
          <div className="loader-progress-bar" style={{ width: `${progress}%` }} />
        </div>
        <div className="loader-percentage">{Math.floor(progress)}%</div>
      </div>
    </div>
  )
}
