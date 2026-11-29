
function InputField({ 
    label,
    name, 
    type="text", 
    value, 
    onChange,
    placeholder="",
    id,
    required = false,
    disabled= false
}) {

    return (
        <div className="input-field">
            <label htmlFor={id}> {label} </label>
            <input
                    id={id}
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    disabled={disabled}
            />
        </div>
     
    );
}

export default InputField;