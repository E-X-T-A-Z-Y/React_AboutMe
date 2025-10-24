import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AboutMe from "./AboutMe";
import Hobby from "./Hobby";
import HobbyPhoto from "./HobbyPhoto";
import "./App.css";

function App() {
  return (
    <Router>
      <nav className="navbar">
        <div className="container">
          <Link to="/">Про мене</Link>
          <Link to="/hobby">Хобі</Link>
          <Link to="/photos">Фото</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<AboutMe />} />
        <Route path="/hobby" element={<Hobby />} />
        <Route path="/photos" element={<HobbyPhoto />} />
      </Routes>
    </Router>
  );
}

export default App;
