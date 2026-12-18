import { programs } from '../data/siteData'
import ProgramCard from '../components/ProgramCard'

const stats = [['2 года', 'практического обучения'], ['70%', 'занятий — практика'], ['5', 'прикладных программ'], ['2027', 'год нового набора']]

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> ИНЖЕНЕРНЫЙ КОЛЛЕДЖ · БИШКЕК</div>
          <h1>Инженеры,<br />которые делают,<br /><span>а не просто<br />учатся.</span></h1>
          <p>E|C — колледж нового поколения в сердце Кыргызстана. Два года практики, реальные проекты для компаний-партнёров и первая работа — ещё до выпуска.</p>
          <div className="hero-actions"><a className="button button-red" href="/admissions">Подать заявку <span>→</span></a><a className="button button-outline" href="/academics">Смотреть направления</a></div>
          <div className="hero-note"><span className="note-line" /> РОЖДЁН В КЫРГЫЗСТАНЕ. СТРОИМ СВЕТЛОЕ ЗАВТРА.</div>
        </div>
        <div className="hero-art">
          <img className="hero-photo" src="/images/students-hero.png" alt="Студенты инженерного колледжа вместе работают над учебным проектом" />
        </div>
      </section>
      <section className="stat-strip"><div className="page-container stats-grid">{stats.map(([value, label]) => <div className="stat" key={value}><b>{value}</b><span>{label}</span></div>)}</div></section>
      <section className="section page-container" id="programs">
        <div className="section-heading"><div><div className="eyebrow">НАЙДИ СВОЁ НАПРАВЛЕНИЕ</div><h2>Учёба с реальным результатом</h2></div><a className="text-link" href="/academics">Все направления <span>→</span></a></div>
        <p className="section-lead">Выбери программу по интересу. В каждой — фундаментальные знания, командные задания и портфолио проектов.</p>
        <div className="program-grid">{programs.map((program, index) => <ProgramCard key={program.slug} program={program} index={index} />)}</div>
      </section>
      <section className="path-section">
        <div className="page-container path-layout"><div className="path-copy"><div className="eyebrow">ПРОСТО НАЧАТЬ</div><h2>Твой путь<br />начинается здесь.</h2><p>Оставь заявку, познакомься с программой и командой. Мы поможем понять, что подойдёт именно тебе.</p><a className="button button-light" href="/admissions">Этапы поступления <span>→</span></a></div><div className="step-list">{[['01', 'Выбери программу', 'Изучи направления и задай вопросы.'], ['02', 'Заполни заявку', 'Расскажи о себе — это займёт несколько минут.'], ['03', 'Познакомься с нами', 'Встреча-знакомство и рекомендации по поступлению.'], ['04', 'Начни учиться', 'Подготовь документы и присоединяйся к группе.']].map(([n, title, text]) => <div className="step" key={n}><span>{n}</span><div><b>{title}</b><p>{text}</p></div><span className="step-plus">↗</span></div>)}</div></div>
      </section>
      <section className="section page-container">
        <div className="section-heading"><div><div className="eyebrow">ЖИЗНЬ ЗА ПРЕДЕЛАМИ АУДИТОРИИ</div><h2>Учись вместе с сообществом</h2></div><a href="/student-life" className="text-link">Студенческая жизнь <span>→</span></a></div>
        <div className="life-grid"><a className="life-card life-card-large" href="/student-life/project-based-learning"><span className="life-symbol">⌘</span><small>01 / ПРАКТИКА</small><h3>Проекты,<br />которые работают</h3><span className="life-link">Открыть раздел ↗</span></a><a className="life-card life-card-blue" href="/student-life/labs"><span className="life-symbol">⌁</span><small>02 / СООБЩЕСТВО</small><h3>Лаборатории<br />и клубы</h3><span className="life-link">Исследовать ↗</span></a><a className="life-card life-card-warm" href="/student-life/internships"><span className="life-symbol">✳</span><small>03 / КАРЬЕРА</small><h3>Стажировки<br />и наставники</h3><span className="life-link">Подробнее ↗</span></a></div>
      </section>
      <section className="portal-callout page-container"><div><div className="eyebrow">ДЛЯ НАШИХ СТУДЕНТОВ</div><h2>Всё для учёбы<br />в одном месте.</h2><p>Материалы занятий, короткие тесты и история результатов — загляни в учебный портал.</p><a className="button button-red" href="/portal">Перейти в портал <span>→</span></a></div><div className="portal-preview"><div className="preview-top"><span>STUDENT SPACE</span><span>●●●</span></div><div className="preview-welcome">Добро пожаловать,<br /><b>Айжан!</b></div><div className="preview-progress"><span>ПРОГРЕСС НЕДЕЛИ</span><b>68%</b><i><em /></i></div><div className="preview-row"><span>Материалы курса</span><b>12 →</b></div><div className="preview-row"><span>Новые тесты</span><b>03 →</b></div></div></section>
      <section className="contact-band" id="contact"><div className="page-container contact-inner"><div><div className="eyebrow">ЕСТЬ ВОПРОСЫ?</div><h2>Будем рады знакомству.</h2></div><a className="button button-light" href="/contacts">Связаться с нами <span>→</span></a></div></section>
    </main>
  )
}
