import { useEffect, useState } from 'react'

export default function DownloadPrompt({ path }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    setVisible(true)
  }, [path])

  useEffect(() => {
    const intervalId = window.setInterval(() => setVisible(true), 60_000)
    return () => window.clearInterval(intervalId)
  }, [])

  function dismiss() {
    setVisible(false)
  }

  if (!visible) return null

  return (
    <aside className="download-prompt" role="dialog" aria-labelledby="download-prompt-title" aria-describedby="download-prompt-description">
      <button className="download-prompt-close" type="button" aria-label="Закрыть предложение" onClick={dismiss}>×</button>
      <div className="download-prompt-icon" aria-hidden="true">
        <svg viewBox="0 0 48 48" role="presentation">
          <path d="M12.2 17.4 9.5 12.7a1 1 0 0 1 1.7-1l2.9 5a16.8 16.8 0 0 1 19.8 0l2.9-5a1 1 0 1 1 1.7 1l-2.7 4.7A14.6 14.6 0 0 1 43 29H5a14.6 14.6 0 0 1 7.2-11.6ZM15 25.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm18 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM6 32h36v2.5a3.5 3.5 0 0 1-3.5 3.5H9.5A3.5 3.5 0 0 1 6 34.5V32Z" />
        </svg>
      </div>
      <div className="download-prompt-copy">
        <div className="eyebrow">ПРИЛОЖЕНИЕ ДЛЯ ANDROID</div>
        <h2 id="download-prompt-title">Пробный вступительный тест</h2>
        <p id="download-prompt-description">Подготовьтесь к поступлению! Скачайте наше мобильное приложение и пройдите пробный вступительный тест, чтобы проверить свои знания</p>
        <div className="download-prompt-actions">
          <a className="button button-red" href="/downloads/entrance-exam.apk" download="entrance-exam.apk" onClick={dismiss}>Скачать приложение <span>↓</span></a>
          <button className="download-prompt-continue" type="button" onClick={dismiss}>Продолжить на сайте</button>
        </div>
      </div>
    </aside>
  )
}
