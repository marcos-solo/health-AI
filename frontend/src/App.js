import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import PatientRecords from "./PatientRecords";
import AddPatient from "./AddPatient";
import PatientDetails from "./PatientDetails";
import "./styles.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Home = () => {
  return (
    <div className="landing-page">
      <h1>Intelligent Medical Diagnosis at Your Fingertips</h1>
      <p>
        Leverage our advanced AI-powered diagnostic system to quickly identify
        potential health conditions based on symptoms. Streamline patient
        management and gain clinical insights in seconds.
      </p>
      <Link to="/add-patient">
        <button className="get-started-btn">Start Diagnosis</button>
      </Link>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <div className="app-container">
        {/* Navigation Bar */}
        <nav className="navbar">
          <Link to="/" style={{ textDecoration: 'none' }}>
            <h1 className="logo">MediAI</h1>
          </Link>
          <ul className="nav-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/add-patient">Add Patient</Link>
            </li>
            <li>
              <Link to="/patient-records">Patient Records</Link>
            </li>
          </ul>
        </nav>

        {/* Toast Notification Container */}
        <ToastContainer />

        {/* Page Content */}
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add-patient" element={<AddPatient />} />
            <Route path="/patient-records" element={<PatientRecords />} />
            <Route path="/patient/:id" element={<PatientDetails />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
