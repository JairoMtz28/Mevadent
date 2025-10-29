import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './Navbar';
import Agenda from './pages/Agenda/Agenda';
import Pacientes from './pages/Pacientes';
import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <main style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Navigate to="/agenda" />} />
          
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/pacientes" element={<Pacientes />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
