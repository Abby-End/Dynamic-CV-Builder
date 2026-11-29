
function CVPreview({ cvData }) {
    //only display education entries that contain information
    //filter Education entries
    const filledEducation = cvData.education.filter((entry) =>
        Object.values(entry).some((value) => value !== "" && value !== entry.id)
    );

    //for the Experience section
    //filter Experience entries
    const filledExperience = cvData.experience.filter((entry) =>
        Object.values(entry).some((value) => value !=="" && value !== entry.id));

    return (
        <div className="cv-preview">
            <h2>CV Preview</h2>
            {/* --------------------------------------------------------------------------------------*/}
            {/* Personal Information*/}
            <div>
                <h3>{cvData.personal.name}</h3>
                <p>{cvData.personal.email}</p>
                <p>{cvData.personal.phone}</p>
                <p>{cvData.personal.location}</p>
                <p>{cvData.personal.linkedin}</p>
                <p>{cvData.personal.github}</p>
            </div>

            {/* --------------------------------------------------------------------------------------*/}
            {/* Education */}
            {filledEducation.length > 0 && (
                <section>
                    <h3>Education</h3>

                    {filledEducation.map((entry) => (
                        <div key={entry.id}>
                            <h4>{entry.school}</h4>
                            <p>{entry.degree} {entry.field}</p>
                            <p>{entry.from} - {entry.to}</p>
                        </div>
                    ))}
                </section>
            )}
{/* --------------------------------------------------------------------------------------*/}
            {/* Experience */}
            {filledExperience.length > 0 && (
                <section>
                    <h3>Experience</h3>

                    {filledExperience.map((entry) => (
                        <div key={entry.id}>
                            <h4>{entry.position}</h4>
                            <p>{entry.company}</p>
                            <p>{entry.from} - {entry.to}</p>
                            <p>{entry.description}</p>
                        </div>
                    ))}
                </section>

            )}

{/* --------------------------------------------------------------------------------------*/}
            {/* Skill*/}
            {cvData.skills.length > 0 && (
                <section>
                    <h3>Skills</h3>
                    <ul>
                        {cvData.skills.map((skill, index) =>
                        <li key={index}>{skill} </li>)}
                    </ul>
                </section>
            )}
        </div>
    );
}

export default CVPreview;