import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AcademicAdvisor from "./pages/AcademicAdvisor";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/advisor" element={<AcademicAdvisor />} />
      </Routes>
    </Router>
  );
}

export default App;
