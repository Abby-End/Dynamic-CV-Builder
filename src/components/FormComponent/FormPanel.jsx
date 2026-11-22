import PersonalForm from "./PersonalForm";
import EducationForm from "./EducationForm";
import ExperienceForm from "./ExperienceForm";
import SkillsForm from "./SkillsForm";

{/*recieve props fron App.jsx */}
function FormPanel ({ personalData, onPersonalChange }) {
    
    return(
        <div className= "form-panel">
            <h2>CV Builder</h2>
            {/* Render the PersonalForm*/}
            <PersonalForm
                personalData={personalData}
                onPersonalChange={onPersonalChange}
            />

        </div>
    );
}

export default FormPanel;