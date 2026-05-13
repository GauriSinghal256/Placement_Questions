export function ExperienceList({ experiences }) {
  return (
    <div className="experience-list">
      {experiences.map((experience) => (
        <article className="experience-item" key={experience._id}>
          <div>
            <h3>{experience.student?.name}</h3>
            <p>
              {experience.student?.branch} | {experience.student?.graduationYear} | {experience.role}
            </p>
          </div>
          <span className="status-pill">{experience.result}</span>
          <div className="round-summary">
            {experience.rounds.map((round) => (
              <p key={`${experience._id}-${round.name}`}>
                <strong>{round.name}:</strong> {round.description}
              </p>
            ))}
          </div>
          {experience.advice && <p className="advice">Advice: {experience.advice}</p>}
        </article>
      ))}
    </div>
  );
}
