import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Shield, Thermometer, Map as MapIcon, AlertTriangle, Package, Activity } from 'lucide-react';
import axios from 'axios';
import MapView from './MapView';
import AlertPanel from './AlertPanel';

const API_BASE_URL = 'http://localhost:8000';

const Dashboard = () => {
  const [batches, setBatches] = useState([]);
  const [forecastData, setForecastData] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [blockchainValid, setBlockchainValid] = useState(false);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000); // Refresh data every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      // Fetch Batches
      const batchesRes = await axios.get(`${API_BASE_URL}/batches/`);
      setBatches(batchesRes.data);

      // Fetch Blockchain Status
      const blockchainRes = await axios.get(`${API_BASE_URL}/blockchain/`);
      setBlockchainValid(blockchainRes.data.valid);

      // Fetch Forecast Data (example for Region A)
      const forecastRes = await axios.get(`${API_BASE_URL}/forecast/RegionA?pop_density=1500&cases=70&health_score=7`);
      setForecastData([{ name: forecastRes.data.region, demand: forecastRes.data.predicted_demand }]);

      // Simulate Cold Chain Alerts
      const coldChainAlerts = [];
      for (const batch of batchesRes.data) {
        const monitorRes = await axios.get(`${API_BASE_URL}/monitor/${batch.batch_id}`);
        if (monitorRes.data.status === 'ALERT') {
          coldChainAlerts.push({
            id: batch.batch_id,
            message: `Batch ${batch.batch_id} temperature alert: ${monitorRes.data.temperature}°C`,
          });
        }
      }
      setAlerts(coldChainAlerts);

    } catch (error) {
      console.error('Error fetching data:', error);
      // Set dummy data if API fails for demonstration
      setBatches([
        { batch_id: 'VAC-001', vaccine_type: 'COVID-19', status: 'In Transit', temp: 4.2 },
        { batch_id: 'VAC-002', vaccine_type: 'Flu', status: 'Delivered', temp: 5.1 },
        { batch_id: 'VAC-003', vaccine_type: 'Polio', status: 'Alert', temp: 9.4 },
      ]);
      setForecastData([
        { name: 'Region A', demand: 4000 },
        { name: 'Region B', demand: 3000 },
        { name: 'Region C', demand: 2000 },
      ]);
      setBlockchainValid(false);
      setAlerts([
        { id: 'sim-alert-1', message: 'Simulated: Batch VAC-003 temperature alert: 9.4°C' }
      ]);
    }
  };

  const handleCloseAlert = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-blue-900">VaccineGuard AI</h1>
          <p className="text-gray-600">Secure AI-Powered Vaccine Distribution Dashboard</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-500">
            <p className="text-xs text-gray-500 uppercase">Blockchain Status</p>
            <p className={`font-bold ${blockchainValid ? 'text-green-600' : 'text-red-600'} flex items-center gap-1`}>
              <Shield size={16} /> {blockchainValid ? 'Verified' : 'Compromised'}
            </p>
          </div>
        </div>
      </header>

      <AlertPanel alerts={alerts} onClose={handleCloseAlert} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><Package /></div>
            <h3 className="font-semibold text-gray-700">Total Batches</h3>
          </div>
          <p className="text-4xl font-bold text-gray-900">{batches.length}</p>
          <p className="text-sm text-gray-500 mt-2">Live data from API</p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-red-100 text-red-600 rounded-lg"><AlertTriangle /></div>
            <h3 className="font-semibold text-gray-700">Active Alerts</h3>
          </div>
          <p className="text-4xl font-bold text-gray-900">{alerts.length}</p>
          <p className="text-sm text-red-600 mt-2">Requires immediate action</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg"><Activity /></div>
            <h3 className="font-semibold text-gray-700">System Health</h3>
          </div>
          <p className="text-4xl font-bold text-gray-900">{blockchainValid ? 'Good' : 'Warning'}</p>
          <p className="text-sm text-gray-500 mt-2">Blockchain status: {blockchainValid ? 'Verified' : 'Compromised'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Activity className="text-blue-500" /> AI Demand Forecasting
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="demand" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Thermometer className="text-red-500" /> Cold Chain Monitoring
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-400 text-sm border-b">
                  <th className="pb-3 font-medium">Batch ID</th>
                  <th className="pb-3 font-medium">Type</th>
                  <th className="pb-3 font-medium">Temp</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {batches.map((batch) => (
                  <tr key={batch.batch_id} className="text-sm">
                    <td className="py-4 font-medium text-gray-900">{batch.batch_id}</td>
                    <td className="py-4 text-gray-600">{batch.vaccine_type}</td>
                    <td className={`py-4 font-bold ${batch.temp > 8 || batch.temp < 2 ? 'text-red-500' : 'text-green-600'}`}>
                      {batch.temp}°C
                    </td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        (batch.temp > 8 || batch.temp < 2) ? 'bg-red-100 text-red-700' : 
                        batch.status === 'In Transit' ? 'bg-blue-100 text-blue-700' : 
                        'bg-green-100 text-green-700'
                      }`}>
                        {(batch.temp > 8 || batch.temp < 2) ? 'ALERT' : batch.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="lg:col-span-2">
          <MapView />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
