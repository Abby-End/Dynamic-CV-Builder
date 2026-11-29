
function CVHeader ({data}) {
    return(
        <>
            <div>
                <h3>{data.name}</h3>
                <p>{data.email}</p>
                <p>{data.phone}</p>
                <p>{data.location}</p>
                <p>{data.linkedin}</p>
                <p>{data.github}</p>
            </div>
        </>
    );
}

export default CVHeader;