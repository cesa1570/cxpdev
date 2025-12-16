import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/dashboard/Dashboard';
import Ecommerce from './pages/dashboard/Ecommerce';
import Analytics from './pages/dashboard/Analytics';
import POSInventory from './pages/dashboard/POSInventory';
import IoTMonitor from './pages/dashboard/IoTMonitor';
import DashboardLayout from './layouts/DashboardLayout';

function App() {
  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/ecommerce" element={<Ecommerce />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/pos" element={<POSInventory />} />
          <Route path="/iot" element={<IoTMonitor />} />
        </Routes>
      </DashboardLayout>
    </Router>
  );
}

export default App
