function CVSkills({ data }) {
    return (
        <>
            {data.length > 0 && (
                <section>
                    <h3>Skills</h3>

                    <ul>
                        {data.map((skill, index) => (
                            <li key={index}>{skill}</li>
                        ))}
                    </ul>
                </section>
            )}
        </>
    );
}

export default CVSkills;