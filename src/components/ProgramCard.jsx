export default function ProgramCard({ program, index = 0 }) {
  return (
    <article className={`program-card card-tone-${index % 5}`}>
      <div className="program-card-top"><span className="program-number">{program.number}</span><span className="card-arrow">↗</span></div>
      <div className="program-category">{program.category}</div>
      <h3>{program.title}</h3>
      <p>{program.short}</p>
      <div className="tag-row">{program.tags.slice(0, 3).map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
      <a className="text-link" href={`/academics/${program.slug}`}>О программе <span>→</span></a>
    </article>
  )
}
