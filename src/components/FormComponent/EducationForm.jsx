{/* To display the input form section and Add button*/}
import EducationEntry from "./EducationEntry";
function EducationForm ({
    educationData, 
    onAddEducation, 
    onEducationChange,
    onRemoveEducation}) {
    return(
        <>
            <h2>Educatiom Form</h2>
            {educationData.map((entry) =>(
                <EducationEntry
                    key={entry.id}
                    education={entry}
                    onEducationChange={onEducationChange}
                    onRemoveEducation={onRemoveEducation}
                />
            ))}

            <button type ="button" onClick={onAddEducation}>
                + Add Education
            </button>
        </>
    );
}

export default EducationForm;