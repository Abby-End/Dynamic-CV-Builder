function CVSkills({ data }) {
    if (data.length === 0) return null;

    return (
        <section className="cv-section">
            <h3>Skills</h3>

            <ul className="cv-skills-list">
                {data.map((skill, index) => (
                    <li key={index}>{skill}</li>
                ))}
            </ul>
        </section>
    );
}

export default CVSkills;