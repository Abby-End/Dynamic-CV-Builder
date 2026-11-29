{/* To display the input form section and Add button*/}
import EducationEntry from "./EducationEntry";
function EducationForm ({
    educationData, 
    onAddEducation, 
    onEducationChange,
    onRemoveEducation}) {
    return(
        <section className = "education-form">
            <h2>Education</h2>
            {educationData.map((entry) =>(
                <EducationEntry
                    key={entry.id}
                    education={entry}
                    onEducationChange={onEducationChange}
                    onRemoveEducation={onRemoveEducation}
                />
            ))}

            <button className="add-button" type ="button" onClick={onAddEducation}>
                + Add Education
            </button>
        </section>
    );
}

export default EducationForm;