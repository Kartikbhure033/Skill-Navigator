export default function SkillCard({ skill }) {
  const { icon, symbol, level, title, description, rating, students, duration } = skill;

  return (
    <div className="skill-card">
      <div className="skill-header flex items-center justify-between">
        <div className={`skill-icon ${icon}`}><i className={`fas ${symbol}`} /></div>
        <span className={`skill-level ${level.toLowerCase()}`}>{level}</span>
      </div>
      <h3 className="skill-title">{title}</h3>
      <p className="skill-description">{description}</p>
      <div className="skill-stats">
        <div className="rating"><i className="fas fa-star" /><span>{rating}</span></div>
        <span className="students">{students}</span>{title === 'UI/UX Design' && '`'}
      </div>
      <div className="skill-footer flex items-center justify-between">
        <span className="duration">{duration}</span>
        <a href="#" className="learn-more-btn">Learn More</a>
      </div>
    </div>
  );
}
