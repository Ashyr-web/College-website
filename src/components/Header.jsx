import { useState } from 'react'

const mainLinks = [
  ['Направления', '/academics'],
  ['Поступление', '/admissions'],
  ['О колледже', '/about'],
  ['Контакты', '/contacts'],
  ['Партнёры', '/affiliations'],
]

const studentLinks = [
  ['Обзор', '/student-life'],
  ['Проектное обучение', '/student-life/project-based-learning'],
  ['Менторство', '/student-life/mentorship'],
  ['Лаборатории и клубы', '/student-life/labs'],
  ['Стажировки', '/student-life/internships'],
]

export default function Header({ portal = false }) {
  const [open, setOpen] = useState(false)
  const links = portal
    ? [['Материалы', '/portal/materials'], ['Тесты', '/portal/tests'], ['Кабинет', '/portal/account']]
    : mainLinks

  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="На главную">
        <img className="brand-logo" src="/images/ec-college-logo.png" alt="E|C College — Engineering · Bishkek" />
      </a>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-label={open ? 'Закрыть меню' : 'Открыть меню'} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <div className={`nav-backdrop ${open ? 'visible' : ''}`} onClick={() => setOpen(false)} />
      <nav className={`main-nav ${open ? 'open' : ''}`} aria-label="Главная навигация">
        {portal && <a className="portal-return" href="/">← Главный сайт</a>}
        {links.slice(0, 2).map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        {!portal && <div className="nav-group">
          <a href="/student-life" onClick={() => setOpen(false)}>Студенческая жизнь <span className="nav-chevron">⌄</span></a>
          <div className="nav-dropdown">{studentLinks.slice(1).map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}<span>↗</span></a>)}</div>
        </div>}
        {links.slice(2).map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        {!portal && <a className="nav-portal" href="/portal">Учебный портал <span>↗</span></a>}
        <a className="button button-small button-red nav-apply" href="/admissions">Подать заявку <span>→</span></a>
      </nav>
    </header>
  )
}
