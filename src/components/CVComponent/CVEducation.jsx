
function CVEducation ({data}) {
    // Only display education entries that contain information
    const filledEducation = data.filter((entry) =>
        Object.values(entry).some(
            (value) => value !== "" && value !== entry.id
        )
    );
    return(
        <>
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
        </>
    );
}

export default CVEducation;