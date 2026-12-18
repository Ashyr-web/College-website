import { useState } from 'react'
import PageIntro from '../components/PageIntro'
import { programs } from '../data/siteData'

const lifeLinks = [
  ['Практические проекты', 'Учись применять знания на учебных и командных проектах.', '/student-life/project-based-learning', '01'],
  ['Менторство и тьюторство', 'Получай обратную связь и поддержку от преподавателей и практиков.', '/student-life/mentorship', '02'],
  ['Олимпиады и конкурсы', 'Проверяй идеи в состязаниях и представляй свои решения.', '/student-life/olympiads', '03'],
  ['Лаборатории и библиотека', 'Находи единомышленников, экспериментируй и создавай.', '/student-life/labs', '04'],
  ['Enactus', 'Работай в команде над инициативами с практической пользой.', '/student-life/enactus', '05'],
  ['DevClub', 'Обсуждай технологии, делись опытом и создавай проекты вместе.', '/student-life/devclub', '06'],
  ['Хакатоны', 'Пробуй решать задачи в коротком командном формате.', '/student-life/hackathons', '07'],
  ['Стажировки', 'Знакомься с профессиональной средой и готовься к первым задачам.', '/student-life/internships', '08'],
]

function Admissions() {
  const [submitted, setSubmitted] = useState(false)
  function submit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    localStorage.setItem('college-admission-draft', JSON.stringify(Object.fromEntries(formData)))
    setSubmitted(true)
  }
  return <main><PageIntro eyebrow="ГЛАВНАЯ / ПОСТУПЛЕНИЕ" title={<>Твоё будущее<br /><span>начинается с шага.</span></>} description="Расскажи нам о себе — команда приёмной комиссии поможет разобраться с программой и этапами поступления." /><section className="page-container section admission-layout"><div className="admission-copy"><div className="eyebrow">КАК ЭТО РАБОТАЕТ</div><h2>Простой путь<br />к новой профессии.</h2>{[['01', 'Оставь контакты', 'Заполни короткую форму справа.'], ['02', 'Обсуди программу', 'Уточним цели и ответим на вопросы.'], ['03', 'Подготовь документы', 'Подскажем актуальный список для поступления.']].map(([n, title, text]) => <div className="admission-step" key={n}><span>{n}</span><div><b>{title}</b><p>{text}</p></div></div>)}</div><form className="admission-form" onSubmit={submit}><div className="eyebrow">ЗАЯВКА НА КОНСУЛЬТАЦИЮ</div>{submitted ? <div className="form-success"><span>✓</span><h3>Заявка сохранена</h3><p>Это демонстрационный прототип. Ваши данные сохранены только в этом браузере.</p><button className="text-link" type="button" onClick={() => setSubmitted(false)}>Отправить ещё одну →</button></div> : <><label>Имя и фамилия<input name="name" required placeholder="Как к вам обращаться?" /></label><label>Телефон или email<input name="contact" required placeholder="+996 ... или email" /></label><label>Интересующее направление<select name="program" required defaultValue=""><option value="" disabled>Выберите направление</option>{programs.map((program) => <option key={program.slug}>{program.title}</option>)}</select></label><label className="consent"><input type="checkbox" required />Согласен(на) на обработку данных для связи по заявке.</label><button className="button button-red" type="submit">Отправить заявку <span>→</span></button><small>Демо-форма: данные не отправляются на сервер.</small></>}</form></section></main>
}

function Contacts() {
  return <main><PageIntro eyebrow="ГЛАВНАЯ / КОНТАКТЫ" title={<>Давайте<br /><span>знакомиться.</span></>} description="Мы на связи, чтобы помочь с выбором направления и ответить на вопросы о поступлении." /><section className="page-container section contact-details"><div className="contact-card"><span className="contact-icon">↗</span><small>НАПИШИТЕ НАМ</small><h2>Электронная почта</h2><a href="mailto:info@college.edu.kg">info@college.edu.kg</a></div><div className="contact-card"><span className="contact-icon">⌖</span><small>МЫ НАХОДИМСЯ</small><h2>Бишкек, Кыргызстан</h2><p>Приёмная комиссия работает по предварительной договорённости.</p></div><div className="contact-card"><span className="contact-icon">◷</span><small>ВРЕМЯ ДЛЯ ВСТРЕЧИ</small><h2>Будни · 09:00–17:00</h2><p>Напишите нам, чтобы выбрать удобное время.</p></div></section></main>
}

function About() {
  return <main><PageIntro eyebrow="ГЛАВНАЯ / О КОЛЛЕДЖЕ" title={<>Образование,<br /><span>которое становится делом.</span></>} description="Мы объединяем инженерное мышление, творческий подход и внимательное отношение к людям." /><section className="page-container section about-layout"><div><div className="eyebrow">НАШ ПОДХОД</div><h2>Знания имеют силу,<br />когда ими пользуешься.</h2></div><div className="about-copy"><p>Колледж создан для тех, кто хочет не только изучать теорию, но и превращать её в работающие решения. В учебной среде важны любознательность, сотрудничество и уважение к разным идеям.</p><p>Программы соединяют базовые дисциплины и проектную работу. Студенты учатся задавать вопросы, проверять гипотезы и представлять результаты своей работы.</p></div></section><section className="principles-band"><div className="page-container principles-grid">{[['01', 'Учиться на практике'], ['02', 'Создавать в команде'], ['03', 'Расти с поддержкой']].map(([n, label]) => <div key={n}><span>{n}</span><b>{label}</b></div>)}</div></section></main>
}

function Affiliations() {
  const names = ['Технологические команды', 'Креативные студии', 'Образовательные сообщества', 'Локальные компании', 'Инженерные лаборатории', 'Предприниматели региона']
  return <main><PageIntro eyebrow="ГЛАВНАЯ / ПАРТНЁРЫ" title={<>Учимся у тех,<br /><span>кто создаёт будущее.</span></>} description="Профессиональное сообщество помогает знакомиться с разными практиками и решать задачи из реального мира." /><section className="page-container section"><div className="section-heading"><div><div className="eyebrow">СООБЩЕСТВО</div><h2>Открыты к сотрудничеству</h2></div></div><div className="partner-grid">{names.map((name, i) => <div className="partner-card" key={name}><span>0{i + 1}</span><b>{name}</b><i>↗</i></div>)}</div></section><section className="bottom-cta"><div className="page-container bottom-cta-inner"><div><div className="eyebrow">ДЛЯ ОРГАНИЗАЦИЙ И КОМАНД</div><h2>Создадим что-то вместе.</h2></div><a href="mailto:info@college.edu.kg?subject=Сотрудничество" className="button button-light">Написать нам <span>→</span></a></div></section></main>
}

function StudentLife({ path }) {
  const isIndex = path === '/student-life'
  const chosen = lifeLinks.find(([, , href]) => href === path) ?? lifeLinks.find(([, , href]) => path.startsWith(href))
  return <main><PageIntro eyebrow={isIndex ? 'ГЛАВНАЯ / СТУДЕНЧЕСКАЯ ЖИЗНЬ' : 'ГЛАВНАЯ / СТУДЕНЧЕСКАЯ ЖИЗНЬ / РАЗДЕЛ'} title={isIndex ? <>Учёба — это<br /><span>больше, чем занятия.</span></> : <>{chosen?.[0] || 'Возможности для роста'}<br /><span>вместе с сообществом.</span></>} description={isIndex ? 'Пробуй новое, работай над проектами, находи друзей и постепенно открывай свой профессиональный путь.' : chosen?.[1] || 'Открывай новые направления и находи опыт, который помогает расти.'} /><section className="page-container section"><div className="life-list">{lifeLinks.map(([title, text, href, number]) => <a className="life-list-item" key={href} href={href}><span>{number}</span><div><h2>{title}</h2><p>{text}</p></div><i>↗</i></a>)}</div><a href="/portal" className="portal-inline"><span>СТУДЕНЧЕСКИЙ ПОРТАЛ</span><b>Материалы, тесты и личный кабинет <i>→</i></b></a></section></main>
}

function ProgramDetail({ path }) {
  const slug = path.split('/').pop()
  const program = programs.find((item) => item.slug === slug)
  if (!program) return <NotFound />
  return <main><PageIntro eyebrow={`ГЛАВНАЯ / НАПРАВЛЕНИЯ / ${program.number}`} title={<>{program.title}<br /><span>учись через практику.</span></>} description={program.body}><div className="intro-facts"><span>2 года обучения</span><span>Проектные модули</span><span>Практический фокус</span></div></PageIntro><section className="page-container section detail-layout"><div><div className="eyebrow">ЧЕМУ ТЫ НАУЧИШЬСЯ</div><h2>Знания, навыки<br />и портфолио.</h2><div className="tag-row detail-tags">{program.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div><div className="detail-text"><p>{program.body}</p><p>На занятиях ты будешь работать в команде, обсуждать решения и учиться ясно презентовать результат. Конкретный учебный план можно уточнить у приёмной комиссии.</p><a className="button button-red" href="/admissions">Узнать о поступлении <span>→</span></a></div></section></main>
}

function NotFound() {
  return <main><PageIntro eyebrow="404 / СТРАНИЦА НЕ НАЙДЕНА" title={<>Похоже, этот путь<br /><span>пока не проложен.</span></>} description="Проверь адрес или вернись к разделам сайта." /><div className="page-container section"><a className="button button-red" href="/">На главную <span>→</span></a></div></main>
}

export function SitePage({ path }) {
  if (path === '/admissions') return <Admissions />
  if (path === '/career-test') return <CareerTest />
  if (path === '/thank-you') return <ThankYou />
  if (path === '/ec_app') return <StudentLife path="/student-life" />
  if (path === '/contacts') return <Contacts />
  if (path === '/about') return <About />
  if (path === '/affiliations') return <Affiliations />
  if (path.startsWith('/student-life')) return <StudentLife path={path} />
  if (path.startsWith('/academics/')) return <ProgramDetail path={path} />
  if (path.startsWith('/news/')) return <News />
  return <NotFound />
}

function CareerTest() {
  const questions = [
    { prompt: 'Что тебе интереснее всего?', options: [['Создавать сайты и приложения', 0], ['Исследовать, как защищены системы', 1], ['Объединять людей и идеи', 2], ['Придумывать удобные интерфейсы', 3], ['Рассказывать о проектах', 4]] },
    { prompt: 'Какую задачу ты бы выбрал(а)?', options: [['Написать небольшую программу', 0], ['Найти слабые места в учебном макете', 1], ['Распланировать работу команды', 2], ['Улучшить дизайн приложения', 3], ['Подготовить кампанию для события', 4]] },
    { prompt: 'В какой роли видишь себя в проекте?', options: [['Разработчик', 0], ['Специалист по безопасности', 1], ['Организатор', 2], ['Дизайнер', 3], ['Коммуникатор', 4]] },
  ]
  const [answers, setAnswers] = useState({})
  const [complete, setComplete] = useState(false)
  const suggested = programs[Object.values(answers).reduce((sum, value) => sum + value, 0) % programs.length]
  return <main><PageIntro eyebrow="ГЛАВНАЯ / ТЕСТ НАПРАВЛЕНИЯ" title={<>Найди направление,<br /><span>которое тебе близко.</span></>} description="Ответь на три вопроса — и получи идею, с какой программы можно начать знакомство." /><section className="page-container section"><div className="quiz-panel"><div className="eyebrow">МИНИ-ТЕСТ · 3 ВОПРОСА</div>{complete ? <div className="quiz-result"><div className="eyebrow">ТЕБЕ МОЖЕТ ПОДОЙТИ</div><h2>{suggested.title}</h2><p>{suggested.short}</p><div className="quiz-actions"><a className="button button-red" href={`/academics/${suggested.slug}`}>О программе <span>→</span></a><button type="button" className="button button-outline" onClick={() => { setAnswers({}); setComplete(false) }}>Пройти ещё раз</button></div></div> : <><h2>Что тебе интересно?</h2>{questions.map((question, index) => <fieldset className="question" key={question.prompt}><legend><span>{String(index + 1).padStart(2, '0')}</span>{question.prompt}</legend>{question.options.map(([label, value]) => <label className={answers[index] === value ? 'answer-option selected' : 'answer-option'} key={label}><input type="radio" name={`career-${index}`} checked={answers[index] === value} onChange={() => setAnswers({ ...answers, [index]: value })} />{label}</label>)}</fieldset>)}<button type="button" className="button button-red" disabled={Object.keys(answers).length !== questions.length} onClick={() => setComplete(true)}>Узнать результат <span>→</span></button></>}</div></section></main>
}

function ThankYou() {
  return <main><PageIntro eyebrow="ГОТОВО" title={<>Спасибо за<br /><span>интерес к колледжу.</span></>} description="Демонстрационная страница подтверждения. Для вопросов о поступлении свяжись с приёмной комиссией." /><div className="page-container section"><a className="button button-red" href="/">Вернуться на главную <span>→</span></a></div></main>
}

function News() {
  return <main><PageIntro eyebrow="ГЛАВНАЯ / НОВОСТИ" title={<>Истории и события<br /><span>нашего сообщества.</span></>} description="Новости, заметки и небольшие истории из жизни колледжа." /><section className="page-container section"><div className="news-card"><span className="news-date">СООБЩЕСТВО · 2026</span><h2>Как командные проекты помогают учиться</h2><p>Студенты делятся опытом совместной работы над учебными задачами и первыми прототипами.</p><a href="/student-life/project-based-learning" className="text-link">Читать о проектах →</a></div></section></main>
}
