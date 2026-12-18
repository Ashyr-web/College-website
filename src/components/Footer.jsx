export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <a className="brand brand-footer" href="/">
          <img className="brand-logo" src="/images/ec-college-logo.png" alt="E|C College — Engineering · Bishkek" />
        </a>
        <p>Практическое образование для тех, кто хочет создавать новое.</p>
        <div className="footer-links">
          <a href="/academics">Направления</a><a href="/admissions">Поступление</a>
          <a href="/student-life">Студенческая жизнь</a><a href="/about">О колледже</a>
          <a href="/portal">Учебный портал</a><a href="/contacts">Контакты</a>
        </div>
      </div>
      <div className="footer-bottom"><span>© 2026 · Инженерный колледж</span><a href="mailto:info@college.edu.kg">info@college.edu.kg</a><span>Бишкек, Кыргызстан</span></div>
    </footer>
  )
}
