import { useState } from "react";

function SkillsForm ({
    skillData,
    onAddSkill,
    onRemoveSkill
}) {

    const [skill, setSkill] = useState("");

    return (
        <>
            <div className="skill-form">
                <h2>Skills Form</h2>

                <label>Skills</label>
                <input
                    type="text"
                    value={skill}
                    onChange={(e) => setSkill(e.target.value)}
                />

                {/*add button */}
                <button
                    type="button"
                    onClick={() => onAddSkill(skill)}
                >
                    Add skill
                </button>
                {/* remove button*/}
                <button
                    type="button"
                    onClick={() => onRemoveSkill(skill)}
                >
                    Remove Skill
                </button>
            </div>
            
            
        </>
    );
}

export default SkillsForm;