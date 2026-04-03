import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import PasienDashboard from './pages/PasienDashboard';
import NakesDashboard from './pages/NakesDashboard';
import RegisterPasien from './pages/RegisterPasien';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-primary-light">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/pasien" element={<PasienDashboard />} />
          <Route path="/nakes" element={<NakesDashboard />} />
          <Route path="/nakes/register-pasien" element={<RegisterPasien />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;