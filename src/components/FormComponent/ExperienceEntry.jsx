{/* Displays the inputs for one education entry*/ }

import InputField from "./InputField";
import TextAreaField from "./TextAreaField";

function ExperienceEntry({
    experience,
    onExperienceChange,
    onRemoveExperience
}) {
    const entryId = `experience-${experience.id}`;

    return (
        <div className="experience-entry">

            <h3>Experience Entry</h3>

            <InputField
                label="Company"
                name="company"
                value={experience.company}
                onChange={(e) => onExperienceChange(experience.id, e)}
                placeholder="Company or Organization"
                id={`${entryId}-company`}
            />

            <InputField
                label="Position"
                name="position"
                value={experience.position}
                onChange={(e) => onExperienceChange(experience.id, e)}
                placeholder="Job Title"
                id={`${entryId}-position`}
            />

            <InputField
                label="From"
                name="from"
                type="date"
                value={experience.from}
                onChange={(e) => onExperienceChange(experience.id, e)}
                id={`${entryId}-from`}
            />

            <InputField
                label="To"
                name="to"
                type="date"
                value={experience.to}
                onChange={(e) => onExperienceChange(experience.id, e)}
                id={`${entryId}-to`}
            />

            <div className="full-width">
                <TextAreaField
                    label="Description"
                    name="description"
                    value={experience.description}
                    onChange={(e) => onExperienceChange(experience.id, e)}
                    placeholder="Describe your responsibilities and achievements"
                    id={`${entryId}-description`}
                    rows={4}
                />
            </div>

            <button
                className="remove-button"
                type="button"
                onClick={() => onRemoveExperience(experience.id)}
            >
                Remove Experience
            </button>

        </div>
    );
}

export default ExperienceEntry;
