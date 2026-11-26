import InputField from "./InputField";


function PersonalForm({ personalData, onPersonalChange }) {

    const fields = [
        { label: "Full Name", name: "name", type: "text" },
        { label: "Email", name: "email", type: "email" },
        { label: "Phone", name: "phone", type: "tel" },
        { label: "Location", name: "location", type: "text" },
        { label: "LinkedIn", name: "linkedin", type: "url" },
        { label: "GitHub", name: "github", type: "url" },
    ];
    return (
        <>
            <h2>Personal Information</h2>

            {fields.map((field) => (
                <InputField
                    key={field.name}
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