function CVExperience({ data }) {
    // Only display experience entries that contain information
    const filledExperience = data.filter((entry) =>
        Object.values(entry).some(
            (value) => value !== "" && value !== entry.id
        )
    );


    return(
        <>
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
        </>
    );
}

export default CVExperience;