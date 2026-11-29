import PersonalForm from "./PersonalForm";
import EducationForm from "./EducationForm";
import ExperienceForm from "./ExperienceForm";
import SkillsForm from "./SkillsForm";


{/*recieve props fron App.jsx */ }
function FormPanel({ 
    personalData, 
    onPersonalChange, 
    educationData, 
    onAddEducation, 
    onEducationChange,
    onRemoveEducation,
    experienceData,
    onAddExperience,
    onExperienceChange,
    onRemoveExperience,
    skillData,
    onAddSkill,
    onRemoveSkill,
    loadData
 }) {

    return (
        <div className="form-panel">
            <h2>CV Builder</h2>
            {/* Render the PersonalForm*/}
            <PersonalForm
                personalData={personalData}
                onPersonalChange={onPersonalChange}
            />

            {/* render education form */}
            <EducationForm
                educationData={educationData}
                onAddEducation={onAddEducation}
                onEducationChange={onEducationChange}
                onRemoveEducation={onRemoveEducation}
            />

            {/* render expeience form*/}
            <ExperienceForm
                experienceData={experienceData}
                onAddExperience={onAddExperience}
                onExperienceChange={onExperienceChange}
                onRemoveExperience={onRemoveExperience}
            />

            {/* render skill form*/}
            <SkillsForm 
                skillData={skillData}
                onAddSkill={onAddSkill}
                onRemoveSkill={onRemoveSkill}
            />

           
            {/*load button */}
            <button className="action-button" type="button" onClick={loadData}>
                Load example
            </button>

        </div>
    );
}

export default FormPanel;
