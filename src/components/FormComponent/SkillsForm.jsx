import { useState } from "react";

function SkillsForm({
    skillData,
    onAddSkill,
    onRemoveSkill
}) {

    const [skill, setSkill] = useState("");

    //handle adding a skill
    function handleSubmit(e) {
        e.preventDefault();

        const trimmedSkill = skill.trim();

        if (trimmedSkill === "") return;

        onAddSkill(trimmedSkill);
        setSkill("");
    }

    return (
        <>
            <div className="skill-form">
                <h2>Skills Form</h2>
                <form onSubmit={handleSubmit}>
                    <label>Skills</label>
                    <input
                        type="text"
                        value={skill}
                        onChange={(e) => setSkill(e.target.value)}
                        placeholder="Enter a skill"
                    />

                    {/*add button */}
                    <button
                        type="button"
                        onClick={() => onAddSkill(skill)}
                    >
                        Add skill
                    </button>
                </form>

                {/* Display added skills*/}
                <div className="skill-list" >
                    {skillData.map((item, index) => (
                        <div className="skill-item" key={index}>
                            <span>{item}</span>

                            <button
                                type="button"
                                onClick={() => onRemoveSkill(index)}
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default SkillsForm;