import ExperienceEntry from "./ExperienceEntry";

function ExperienceForm ({
    experienceData,
    onAddExperience,
    onExperienceChange,
    onRemoveExperience
}) {
    return(
        <section className="experience-form">
            <h2>Experience</h2>
            {experienceData.map((entry) => (
                <ExperienceEntry
                    key={entry.id}
                    experience={entry}
                    onExperienceChange={onExperienceChange}
                    onRemoveExperience={onRemoveExperience}
                />
            ))}

            <button className="add-button"
                type="button" onClick={onAddExperience}>
                + Add Experience
            </button>
        
        </section>
    );
}

export default ExperienceForm;