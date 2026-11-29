

function CVHeader({ data }) {
    return (
        <>
            <div>
                <h3>{data.name}</h3>
                <p>{data.email}</p>
                <p>{data.phone}</p>
                <p>{data.location}</p>
                <div className="social-links">
                    {data.linkedin && (
                        <a
                            href={`https://www.linkedin.com/in/${data.linkedin}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            LinkedIn
                        </a>
                    )}

                    {data.github && (
                        <a
                            href={`https://github.com/${data.github}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            GitHub
                        </a>
                    )}
                </div>



            </div>
        </>
    );
}

export default CVHeader;