
function CVHeader({ data }) {
    return (
        <header className="cv-header">
            <h1>{data.name}</h1>

            <div className="cv-contact">
                {data.email && <span>{data.email}</span>}
                {data.phone && <span>{data.phone}</span>}
                {data.location && <span>{data.location}</span>}
            </div>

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
        </header>
    );
}

export default CVHeader;