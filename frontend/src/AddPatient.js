import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./PatientForm.css";

const AddPatient = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:8000/patients/patients/", {
        name,
        age,
        symptoms,
      });
      toast.success("Patient added successfully!");
      setName("");
      setAge("");
      setSymptoms("");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to add patient. Please check the backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>Register New Patient</h2>
        <p className="form-subtitle">Enter the patient's details and symptoms to stay updated.</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              type="number"
              placeholder="e.g. 35"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="symptoms">Symptoms</label>
            <input
              id="symptoms"
              type="text"
              placeholder="e.g. fever, cough, headache"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Registering..." : "Add Patient"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddPatient;
