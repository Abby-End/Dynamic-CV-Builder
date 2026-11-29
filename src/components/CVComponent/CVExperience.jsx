function CVExperience({ data }) {
    const entries = data.filter(entry =>
        entry.company || entry.position || entry.from ||
        entry.to || entry.description
    );

    if (entries.length === 0) return null;

    return (
        <section className="cv-section">
            <h3>Experience</h3>

            {entries.map(entry => (
                <div className="cv-entry" key={entry.id}>
                    <div className="cv-entry-heading">
                        <h4>{entry.position}</h4>
                        <span className="cv-date">
                            {entry.from} {entry.to && `- ${entry.to}`}
                        </span>
                    </div>

                    <p className="cv-subtitle">{entry.company}</p>

                    {entry.description && (
                        <p className="cv-description">{entry.description}</p>
                    )}
                </div>
            ))}
        </section>
    );
}

export default CVExperience;