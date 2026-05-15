import Login from './components/Login.jsx'
import Dashboard from './components/Dashboard.jsx';
import Reports from './components/Reports.jsx';
import TicketDetails from './components/TicketDetails.jsx';
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/ticket-details" element={<TicketDetails />} />
      </Routes>
    </Router>
  )
}

export default App
