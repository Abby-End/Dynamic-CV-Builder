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
  return (
    <div className="app-container">
      <FormPanel 
        personalData={cvData.personal}
        onPersonalChange={handlePersonalChange}
      />
      <CVPreview 
        cvData = {cvData}
      />
    </div>
  );

}

export default App;