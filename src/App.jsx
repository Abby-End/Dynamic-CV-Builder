import { useState } from "react";
import FormPanel from "./components/FormComponent/FormPanel";
import CVPreview from "./components/CVComponent/CVPreview";
import { createInitialCV } from "./data/initialCV";
import "./App.css";

function App() {
  const [cvData, setCvData] = useState(createInitialCV());


  function handlePersonalChange(e) {
    const { name, value } = e.target;

    setCvData((prev) => ({
      ...prev, personal: { ...prev.personal, [name]: value, },
    }));

  }
{/* ---------------------------------------------------------------------------------------*/}
  {/*A function that creates a new education entry */}
  function createEducationEntry () {
    return{
      id: crypto.randomUUID(),
      school: "",
      degree:"",
      field: "",
      from: "",
      to: "",
    };
  }


  {/*Handlers for Education entry field */}

  {/* To add an entry*/}
  function handleAddEducation() {
    const newEntry  = createEducationEntry();

    setCvData((prev) => ({
      ...prev,
      education: [...prev.education, newEntry],
    }));
  } 

  {/* To update an entry*/}
  function handleEducationChange(id, e) {
    const { name, value } = e.target;

    setCvData((prev) => ({...prev, 
      education: prev.education.map((entry) => 
      entry.id === id 
      ? {...entry, [name]: value } 
      : entry),
    }));
  }

  {/* to remove an entry */}
  function handleRemoveEducation(id) {
    
    setCvData((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== id),
    }));
  }
 {/* ---------------------------------------------------------------------------------------*/}
 
 
  return (

    <div className="app-container">
      <FormPanel 
      // for the personal information section
        personalData={cvData.personal}
        onPersonalChange={handlePersonalChange}

      //for the education section
        educationData={cvData.education}
        onAddEducation={handleAddEducation}
        onEducationChange={handleEducationChange}
        onRemoveEducation={handleRemoveEducation}
      />
      <CVPreview 
        cvData = {cvData}
      />
    </div>
  );

}

export default App;