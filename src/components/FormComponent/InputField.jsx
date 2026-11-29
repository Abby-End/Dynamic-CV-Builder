
function InputField({ label, name, type, value, onChange }) {

    return (
        <div className="input-field">
            <label htmlFor={name}> {label} </label>
            <input
                    id={name}
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
            />
        </div>
     
    );
}

export default InputField;