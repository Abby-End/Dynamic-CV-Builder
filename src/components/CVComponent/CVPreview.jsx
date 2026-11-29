import CVHeader from "./CVHeader";
import CVEducation from "./CVEducation";
import CVExperience from "./CVExperience";
import CVSkills from "./CVSkills";

function CVPreview({ cvData, cvRef }) {

    return (
        <div className="cv-preview" ref={cvRef}>
            {/* Personal Information*/}
            <CVHeader data={cvData.personal} />

            {/* Education */}
            <CVEducation data={cvData.education} />

            {/* Experience */}
            <CVExperience data={cvData.experience} />

            {/* Skill*/}
            <CVSkills data={cvData.skills} />    
        </div>
    );
}

export default CVPreview;