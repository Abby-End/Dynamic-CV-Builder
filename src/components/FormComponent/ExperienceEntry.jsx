{/* Displays the inputs for one education entry*/}
function ExperienceEntry ({
    experience,
    onExperienceChange,
    onRemoveExperience
}) {
    return(
        <>
            <div className="experience-entry">
            <h3>Experience Entry</h3>

            <label>Company</label>
            <input
                type="text"
                name="company"
                value={experience.company}
                onChange={(e) => onExperienceChange(experience.id, e)}
                placeholder="Company or Organization"
            />

            <label>Position</label>
            <input
                type="text"
                name="position"
                value={experience.position}
                onChange={(e) => onExperienceChange(experience.id, e)}
                placeholder="Job Title"
            />

            <label>From</label>
            <input
                type="date"
                name="from"
                value={experience.from}
                onChange={(e) => onExperienceChange(experience.id, e)}
            />

            <label>To</label>
            <input
                type="date"
                name="to"
                value={experience.to}
                onChange={(e) => onExperienceChange(experience.id, e)}
            />

            <label>Description</label>
            <textarea
                name="description"
                value={experience.description}
                onChange={(e) => onExperienceChange(experience.id, e)}
                placeholder="Describe your responsibilities and achievements"
            />

            <button
                type="button"
                onClick={() => onRemoveExperience(experience.id)}
            >
                Remove Experience
            </button>
        </div>
        </>
    );
}

export default ExperienceEntry;