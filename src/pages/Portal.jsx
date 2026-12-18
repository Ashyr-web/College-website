import { useMemo, useState } from 'react'
import PageIntro from '../components/PageIntro'
import { materials, quizzes, studentProfile } from '../data/siteData'

const HISTORY_KEY = 'college-quiz-history'

function readHistory() {
  try {
    const value = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

function PortalNav({ active }) {
  return <div className="portal-tabs">{[['Обзор', '/portal'], ['Материалы', '/portal/materials'], ['Тесты', '/portal/tests'], ['Личный кабинет', '/portal/account']].map(([label, href]) => <a className={active === href ? 'active' : ''} href={href} key={href}>{label}</a>)}</div>
}

function PortalHome() {
  const history = readHistory()
  return <><PageIntro eyebrow="УЧЕБНОЕ ПРОСТРАНСТВО" title={<>Твой учебный<br /><span>ритм и прогресс.</span></>} description="Материалы занятий, короткие тесты и результаты обучения — собраны в одном месте." /><section className="page-container portal-area"><PortalNav active="/portal" /><div className="portal-greeting"><div><div className="eyebrow">ЛИЧНЫЙ ОБЗОР</div><h2>Привет, {studentProfile.name.split(' ')[0]}!</h2><p>{studentProfile.group} · хорошего учебного дня.</p></div><a href="/portal/account" className="button button-outline">Мой кабинет <span>→</span></a></div><div className="portal-home-grid"><a href="/portal/materials" className="portal-tile tile-red"><span>01 / БИБЛИОТЕКА</span><b>Учебные<br />материалы</b><i>↗</i><small>{materials.length} материалов · 5 предметов</small></a><a href="/portal/tests" className="portal-tile tile-blue"><span>02 / ПРОВЕРЬ СЕБЯ</span><b>Тесты<br />по предметам</b><i>↗</i><small>{quizzes.length} коротких теста</small></a></div><div className="portal-recent"><div className="section-heading"><div><div className="eyebrow">ПОСЛЕДНЯЯ АКТИВНОСТЬ</div><h2>Результаты тестов</h2></div><a className="text-link" href="/portal/account">Вся история →</a></div>{history.length ? <HistoryList history={history.slice(0, 3)} /> : <p className="empty-note">Здесь появятся результаты после прохождения первого теста.</p>}</div></section></>
}

function MaterialsPage() {
  const [query, setQuery] = useState('')
  const [subject, setSubject] = useState('Все предметы')
  const subjects = ['Все предметы', ...new Set(materials.map((item) => item.subject))]
  const filtered = useMemo(() => materials.filter((item) => (subject === 'Все предметы' || item.subject === subject) && `${item.title} ${item.description} ${item.subject}`.toLowerCase().includes(query.toLowerCase())), [query, subject])
  return <><PageIntro eyebrow="УЧЕБНЫЙ ПОРТАЛ / МАТЕРИАЛЫ" title={<>Материалы<br /><span>для твоего прогресса.</span></>} description="Ищи конспекты и практические задания по предметам. Все файлы доступны для скачивания." /><section className="page-container portal-area"><PortalNav active="/portal/materials" /><div className="materials-toolbar"><label className="search-field"><span>⌕</span><input aria-label="Поиск материалов" placeholder="Поиск по названию или описанию" value={query} onChange={(event) => setQuery(event.target.value)} /></label><select aria-label="Фильтр по предмету" value={subject} onChange={(event) => setSubject(event.target.value)}>{subjects.map((item) => <option key={item}>{item}</option>)}</select></div><div className="materials-list">{filtered.map((item) => <article className="material-row" key={item.id}><span className={`file-badge badge-${item.format.toLowerCase()}`}>{item.format}</span><div className="material-info"><div className="material-subject">{item.subject} <span>·</span> {item.date}</div><h3>{item.title}</h3><p>{item.description}</p></div><a className="download-link" href={item.file} download aria-label={`Скачать ${item.title}`}>Скачать <span>↓</span></a></article>)}</div>{filtered.length === 0 && <p className="empty-note">Материалы не найдены. Попробуй изменить запрос или фильтр.</p>}</section></>
}

function TestsPage() {
  const [subject, setSubject] = useState('Все предметы')
  const [activeQuiz, setActiveQuiz] = useState(null)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const visible = quizzes.filter((quiz) => subject === 'Все предметы' || quiz.subject === subject)
  function start(quiz) {
    setActiveQuiz(quiz)
    setAnswers({})
    setResult(null)
  }
  function finish() {
    const score = activeQuiz.questions.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0)
    const entry = { title: activeQuiz.title, subject: activeQuiz.subject, score, total: activeQuiz.questions.length, date: new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium' }).format(new Date()) }
    const history = readHistory()
    localStorage.setItem(HISTORY_KEY, JSON.stringify([entry, ...history].slice(0, 30)))
    setResult(entry)
  }
  return <><PageIntro eyebrow="УЧЕБНЫЙ ПОРТАЛ / ТЕСТЫ" title={<>Проверь знания.<br /><span>Увидь свой прогресс.</span></>} description="Выбери предмет и пройди небольшой тест. Результат сохранится в твоей истории." /><section className="page-container portal-area"><PortalNav active="/portal/tests" />{activeQuiz ? <div className="quiz-panel"><button type="button" className="back-link" onClick={() => { setActiveQuiz(null); setResult(null) }}>← Все тесты</button><div className="eyebrow">{activeQuiz.subject.toUpperCase()} · {activeQuiz.questions.length} ВОПРОСА</div><h2>{activeQuiz.title}</h2>{result ? <div className="quiz-result"><div className="result-score">{result.score}<span>/{result.total}</span></div><h3>{result.score === result.total ? 'Отличная работа!' : 'Тест завершён'}</h3><p>Результат сохранён в личном кабинете.</p><div className="quiz-actions"><button type="button" className="button button-red" onClick={() => start(activeQuiz)}>Пройти ещё раз <span>↻</span></button><a className="button button-outline" href="/portal/account">Мои результаты</a></div></div> : <><div className="question-list">{activeQuiz.questions.map((question, index) => <fieldset className="question" key={question.prompt}><legend><span>{String(index + 1).padStart(2, '0')}</span>{question.prompt}</legend>{question.options.map((option, optionIndex) => <label className={answers[index] === optionIndex ? 'answer-option selected' : 'answer-option'} key={option}><input type="radio" name={`q-${index}`} checked={answers[index] === optionIndex} onChange={() => setAnswers({ ...answers, [index]: optionIndex })} />{option}</label>)}</fieldset>)}</div><button type="button" className="button button-red" disabled={Object.keys(answers).length !== activeQuiz.questions.length} onClick={finish}>Завершить тест <span>→</span></button></>}</div> : <><div className="materials-toolbar"><div className="eyebrow">ДОСТУПНЫЕ ТЕСТЫ</div><select aria-label="Фильтр тестов по предмету" value={subject} onChange={(event) => setSubject(event.target.value)}><option>Все предметы</option>{quizzes.map((quiz) => <option key={quiz.subject}>{quiz.subject}</option>)}</select></div><div className="test-grid">{visible.map((quiz, index) => <article className="test-card" key={quiz.title}><span className="test-index">0{index + 1} / ТЕСТ</span><h2>{quiz.title}</h2><p>{quiz.description}</p><button className="text-link" type="button" onClick={() => start(quiz)}>Начать тест <span>→</span></button></article>)}</div>{!visible.length && <p className="empty-note">Для этого предмета пока нет тестов.</p>}</>}</section></>
}

function HistoryList({ history }) {
  return <div className="history-list">{history.map((item, index) => <div className="history-row" key={`${item.title}-${item.date}-${index}`}><div><b>{item.title}</b><span>{item.subject} · {item.date}</span></div><strong>{item.score}<small>/{item.total}</small></strong></div>)}</div>
}

function AccountPage() {
  const history = readHistory()
  const average = history.length ? Math.round(history.reduce((sum, item) => sum + item.score / item.total, 0) / history.length * 100) : 0
  return <><PageIntro eyebrow="УЧЕБНЫЙ ПОРТАЛ / ЛИЧНЫЙ КАБИНЕТ" title={<>Твой профиль<br /><span>и результаты.</span></>} description="Демонстрационный кабинет студента: данные профиля, быстрый доступ к материалам и история тестов." /><section className="page-container portal-area"><PortalNav active="/portal/account" /><div className="account-layout"><div className="profile-card"><div className="profile-avatar">{studentProfile.name.split(' ').map((word) => word[0]).slice(0, 2).join('')}</div><div className="eyebrow">СТУДЕНТ</div><h2>{studentProfile.name}</h2><p>{studentProfile.group}</p><div className="profile-email">{studentProfile.email}</div><span className="profile-demo">ДЕМО-ПРОФИЛЬ</span></div><div className="account-main"><div className="account-stats"><div><span>Пройдено тестов</span><b>{history.length}</b></div><div><span>Средний результат</span><b>{average}%</b></div></div><div className="account-links"><div className="section-heading"><div><div className="eyebrow">БЫСТРЫЙ ДОСТУП</div><h2>Учебные материалы</h2></div><a href="/portal/materials" className="text-link">Все материалы →</a></div>{materials.slice(0, 3).map((item) => <a className="account-material" href={item.file} download key={item.id}><span className="file-badge badge-pdf">{item.format}</span><b>{item.title}</b><span>↓</span></a>)}</div><div className="account-history"><div className="section-heading"><div><div className="eyebrow">ТВОИ ПОПЫТКИ</div><h2>История тестов</h2></div><a href="/portal/tests" className="text-link">Все тесты →</a></div>{history.length ? <HistoryList history={history} /> : <p className="empty-note">Пока нет результатов. Пройди первый тест, чтобы увидеть историю.</p>}</div></div></div></section></>
}

export default function Portal({ path }) {
  if (path === '/portal/materials') return <main><MaterialsPage /></main>
  if (path === '/portal/tests') return <main><TestsPage /></main>
  if (path === '/portal/account') return <main><AccountPage /></main>
  return <main><PortalHome /></main>
}
