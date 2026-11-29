import InputField from "./InputField";

function PersonalForm({ personalData, onPersonalChange }) {

    const fields = [
        { label: "Full Name", name: "name", type: "text" },
        { label: "Email", name: "email", type: "email" },
        { label: "Phone", name: "phone", type: "tel" },
        { label: "Location", name: "location", type: "text" },
        { label: "LinkedIn Username", name: "linkedin", type: "text" },
        { label: "GitHub Username", name: "github", type: "text" },
    ];
    return (
        <>
            <h2>Personal Information</h2>

            {fields.map((field) => (
                <InputField
                    key={field.name}
                    id={`personal-${field.name}`}
                    label={field.label}
                    name={field.name}
                    type={field.type}
                    value={personalData[field.name]}
                    onChange={onPersonalChange}
                />

            ))}
        </>
    );
}

export default PersonalForm;