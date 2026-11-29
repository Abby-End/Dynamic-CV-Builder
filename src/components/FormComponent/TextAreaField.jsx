
function TextAreaField({
    label,
    name,
    value,
    onChange,
    placeholder = "",
    id,
    rows = 4
}) {
    return (
        <div className="input-field">
            <label htmlFor={id}>{label}</label>

            <textarea
                id={id}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                rows={rows}
            />
        </div>
    );
}

export default TextAreaField;
