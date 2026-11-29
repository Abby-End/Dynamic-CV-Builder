
import InputField from "./InputField";

function EducationEntry({
    education,
    onEducationChange,
    onRemoveEducation
}) {
    const entryId = `education-${education.id}`;

    return (
        <div className="education-entry">

            <h3>Education Entry</h3>

            <InputField
                label="School"
                name="school"
                value={education.school}
                onChange={(e) => onEducationChange(education.id, e)}
                placeholder="School or University"
                id={`${entryId}-school`}
            />

            <InputField
                label="Degree"
                name="degree"
                value={education.degree}
                onChange={(e) => onEducationChange(education.id, e)}
                placeholder="Degree"
                id={`${entryId}-degree`}
            />

            <InputField
                label="Field of Study"
                name="field"
                value={education.field}
                onChange={(e) => onEducationChange(education.id, e)}
                placeholder="Field of Study"
                id={`${entryId}-field`}
            />

            <InputField
                label="From"
                name="from"
                type="date"
                value={education.from}
                onChange={(e) => onEducationChange(education.id, e)}
                id={`${entryId}-from`}
            />

            <InputField
                label="To"
                name="to"
                type="date"
                value={education.to}
                onChange={(e) => onEducationChange(education.id, e)}
                id={`${entryId}-to`}
            />

            <button
                className="remove-button"
                type="button"
                onClick={() => onRemoveEducation(education.id)}
            >
                Remove Education
            </button>

        </div>
    );
}

export default EducationEntry;
