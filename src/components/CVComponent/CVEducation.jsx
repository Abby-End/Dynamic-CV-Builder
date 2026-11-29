
function CVEducation({ data }) {
    const entries = data.filter(entry =>
        entry.school || entry.degree || entry.field || entry.from || entry.to
    );

    if (entries.length === 0) return null;

    return (
        <section className="cv-section">
            <h3>Education</h3>

            {entries.map(entry => (
                <div className="cv-entry" key={entry.id}>
                    <div className="cv-entry-heading">
                        <h4>{entry.school}</h4>
                        <span className="cv-date">
                            {entry.from} {entry.to && `- ${entry.to}`}
                        </span>
                    </div>

                    <p className="cv-subtitle">
                        {[entry.degree, entry.field].filter(Boolean).join(" in ")}
                    </p>
                </div>
            ))}
        </section>
    );
}

export default CVEducation;