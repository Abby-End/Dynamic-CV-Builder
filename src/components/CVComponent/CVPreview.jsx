
function CVPreview ({ cvData }) {
    return(
        <div className="cv-preview">
            <h2>CV Preview</h2>
            <div>
                <h3>{cvData.personal.name}</h3>
                <p>{cvData.personal.email}</p>
                <p>{cvData.personal.phone}</p>
                <p>{cvData.personal.location}</p>
            </div>
        </div>
    );
}

export default CVPreview;