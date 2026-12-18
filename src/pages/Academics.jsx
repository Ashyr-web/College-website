import { useMemo, useState } from 'react'
import { programs } from '../data/siteData'
import PageIntro from '../components/PageIntro'
import ProgramCard from '../components/ProgramCard'

const filters = ['Все', 'IT и технологии', 'Бизнес', 'Креатив']

export default function Academics() {
  const [active, setActive] = useState('Все')
  const visible = useMemo(() => active === 'Все' ? programs : programs.filter((item) => item.category === active), [active])
  return (
    <main>
      <PageIntro eyebrow="ГЛАВНАЯ / НАПРАВЛЕНИЯ" title={<>Пять направлений.<br /><span>Одна цель — создавать.</span></>} description="Выбери программу под свой интерес: фундаментальные знания, командные проекты и практические навыки.">
        <div className="intro-facts"><span>2 года обучения</span><span>70% практики</span><span>После 9 или 11 класса</span></div>
      </PageIntro>
      <section className="page-container section academics-content">
        <div className="filter-bar" role="group" aria-label="Фильтр программ">{filters.map((filter) => <button type="button" className={active === filter ? 'filter-chip active' : 'filter-chip'} key={filter} onClick={() => setActive(filter)}>{filter}{filter === 'Все' ? ` · ${programs.length}` : ''}</button>)}</div>
        <div className="program-grid">{visible.map((program, index) => <ProgramCard key={program.slug} program={program} index={index} />)}</div>
      </section>
      <section className="bottom-cta"><div className="page-container bottom-cta-inner"><div><div className="eyebrow">ЕСТЬ ВОПРОСЫ О ПРОГРАММАХ?</div><h2>Поможем выбрать.</h2></div><a href="/admissions" className="button button-light">Связаться с приёмной комиссией <span>→</span></a></div></section>
    </main>
  )
}
