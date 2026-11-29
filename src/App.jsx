import { useState, useRef } from "react";
import FormPanel from "./components/FormComponent/FormPanel";
import CVPreview from "./components/CVComponent/CVPreview";
import { createInitialCV } from "./data/initialCV";
import { createExampleCV } from "./data/exampleCV";
import html2pdf from "html2pdf.js";
import "./App.css";

function App() {
  const [cvData, setCvData] = useState(createInitialCV());

  //--------------------------------------ref-----------------------------------
  const cvRef = useRef(null);

  //----------------------------------------Preview-----------------------------------------------------
  //For the preview, flase mean we are in editing
  const [isPreview, setIsPreview] = useState(false);

  //preview toggle
  function handlePreview() {
    setIsPreview((prev) => !prev); //if prev is false, it becomes true
  }

  //----------------------------------------load example CV data------------------------------------------------------

  function handleLoadExample() {
    setCvData(createExampleCV());
  }

  //----------------------------------------Clear all------------------------------------------------------
  function handleClearAll() {
    setCvData(createInitialCV());
  }

  //---------------------------------------personal------------------------------------------------
  function handlePersonalChange(e) {
    const { name, value } = e.target;

    setCvData((prev) => ({
      ...prev, personal: { ...prev.personal, [name]: value, },
    }));

  }

  //---------------------------------------Education------------------------------------------------
  {/*A function that creates a new education entry */ }
  function createEducationEntry() {
    return {
      id: crypto.randomUUID(),
      school: "",
      degree: "",
      field: "",
      from: "",
      to: "",
    };
  }


  {/*Handlers for Education entry field */ }

  {/* To add an entry*/ }
  function handleAddEducation() {
    const newEntry = createEducationEntry();

    setCvData((prev) => ({
      ...prev,
      education: [...prev.education, newEntry],
    }));
  }

  {/* To update an entry*/ }
  function handleEducationChange(id, e) {
    const { name, value } = e.target;

    setCvData((prev) => ({
      ...prev,
      education: prev.education.map((entry) =>
        entry.id === id
          ? { ...entry, [name]: value }
          : entry),
    }));
  }

  {/* to remove an entry */ }
  function handleRemoveEducation(id) {

    setCvData((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== id),
    }));
  }

  //------------------------------------------Experience---------------------------------------------
  //To create a new expierence entry
  function createExperienceEntry() {
    return {
      id: crypto.randomUUID(),
      company: "",
      position: "",
      from: "",
      to: "",
      description: "",
    };
  }

  //Handlers
  //handle adding an entry
  function handleAddExperience() {
    const newEntry = createExperienceEntry();

    setCvData((prev) => ({
      ...prev,
      experience: [...prev.experience, newEntry],
    }));
  }

  //handle changes
  function handleExperienceChange(id, e) {
    const { name, value } = e.target;

    setCvData((prev) => ({
      ...prev,
      experience: prev.experience.map((entry) =>
        entry.id === id
          ? { ...entry, [name]: value }
          : entry
      ),
    }));
  }

  //handle removing an entry
  function handleRemoveExperience(id) {
    setCvData((prev) => ({
      ...prev,
      experience: prev.experience.filter((entry) => entry.id !== id),
    }));
  }


  //-------------------------------------------Skills--------------------------------------------

  //handle adding an entry
  function handleAddSkill(skill) {
    setCvData((prev) => ({
      ...prev,
      skills: [...prev.skills, skill],
    }));
  }

  //handle removing an entry
  function handleRemoveSkill(index) {
    setCvData((prev) => ({
      ...prev,
      skills: prev.skills.filter((entry, i) => i !== index),
    }));
  }


  //------------------------------------Download handler----------------------------------
  function handleDownloadPDF() {
    const element = cvRef.current;

    html2pdf()
      .from(element)
      .save("My-Cv.pdf");
  }

  return (

    <div className="app-container">

      {!isPreview && (
        <FormPanel
          // for the personal information section
          personalData={cvData.personal}
          onPersonalChange={handlePersonalChange}

          //for the education section
          educationData={cvData.education}
          onAddEducation={handleAddEducation}
          onEducationChange={handleEducationChange}
          onRemoveEducation={handleRemoveEducation}

          //for the experience
          experienceData={cvData.experience}
          onAddExperience={handleAddExperience}
          onExperienceChange={handleExperienceChange}
          onRemoveExperience={handleRemoveExperience}

          //for the skill
          skillData={cvData.skills}
          onAddSkill={handleAddSkill}
          onRemoveSkill={handleRemoveSkill}

          // To load example data
          loadData={handleLoadExample}

        />
      )}


      <CVPreview
        cvData={cvData}
        cvRef={cvRef}
      />


      {/*preview button*/}
      <button className="action-button" type="button" onClick={handlePreview}>
        {isPreview ? "Back to Edit" : "Preview CV"}
      </button>

      {/* clear all button*/}
      <button className="remove-button" type="button" onClick={handleClearAll}>
        Clear All
      </button>

      {/*Download button */}
      <button className="action-button" type="button" onClick={handleDownloadPDF}>
        Download PDF
      </button>

      <footer className="app-footer">
        <p>Made with ☕ and React</p>
        <p>© 2026 CV Builder</p>
      </footer>
    </div>
  );

}

export default App;