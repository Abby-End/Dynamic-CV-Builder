
function EducationEntry( 
    educationData,
    onAddEducation,
    onEductionChange,
    onRmoveEducation) {
    return (
        <div className="education-entry">

            <h3>Education Entry</h3>

            {/* School */}
            <label>School</label>
            <input
                type="text"
                name="school"
                value={education.school}
                onChange={(e) =>
                    onEducationChange(education.id, e)
                }
                placeholder="School or University"
            />

            {/* Degree */}
            <label>Degree</label>
            <input
                type="text"
                name="degree"
                value={education.degree}
                onChange={(e) =>
                    onEducationChange(education.id, e)
                }
                placeholder="Degree"
            />

            {/* Field of Study */}
            <label>Field of Study</label>
            <input
                type="text"
                name="field"
                value={education.field}
                onChange={(e) =>
                    onEducationChange(education.id, e)
                }
                placeholder="Field of Study"
            />

            {/* Start Date */}
            <label>From</label>
            <input
                type="date"
                name="from"
                value={education.from}
                onChange={(e) =>
                    onEducationChange(education.id, e)
                }
            />

            {/* End Date */}
            <label>To</label>
            <input
                type="date"
                name="to"
                value={education.to}
                onChange={(e) =>
                    onEducationChange(education.id, e)
                }
            />

            {/* Remove Entry */}
            <button
                type="button"
                onClick={() =>
                    onRemoveEducation(education.id)
                }
            >
                Remove Education
            </button>

        </div>
    );
}

export default EducationEntry;