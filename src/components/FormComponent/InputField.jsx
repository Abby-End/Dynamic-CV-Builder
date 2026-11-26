
function InputField({ label, name, type, value, onChange}) {

    return(
        <label htmlFor={name}>
            {label}
            <input
                id={name}
                type={type}
                name={name}
                value={value}
                onChange={onChange}
            />
        </label>
    );
}

export default InputField;