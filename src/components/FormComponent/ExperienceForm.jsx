import ExperienceEntry from "./ExperienceEntry";

function ExperienceForm ({
    experienceData,
    onAddExperience,
    onExperienceChange,
    onRemoveExperience
}) {
    return(
        <>
            <h2>Experience Form</h2>
            {experienceData.map((entry) => (
                <ExperienceEntry
                    key={entry.id}
                    experience={entry}
                    onExperienceChange={onExperienceChange}
                    onRemoveExperience={onRemoveExperience}
                />
            ))}

            <button type="button" onClick={onAddExperience}>
                + Add Experience
            </button>
        
        </>
    );
}

export default ExperienceForm;