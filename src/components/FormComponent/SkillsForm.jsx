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
                <h2>Skills</h2>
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
                        className="add-button"
                        type="submit"
                    >
                        + Add skill
                    </button>
                </form>

                {/* Display added skills*/}
                <div className="skill-list" >
                    {skillData.map((item, index) => (
                        <div className="skill-item" key={index}>
                            <span>{item}</span>

                            <button
                                className="remove-button"
                                type="button"
                                onClick={() => onRemoveSkill(index)}
                            >
                                x
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default SkillsForm;