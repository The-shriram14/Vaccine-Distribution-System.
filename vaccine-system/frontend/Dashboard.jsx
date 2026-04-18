import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Shield, Thermometer, Map as MapIcon, AlertTriangle, Package, Activity } from 'lucide-react';

const Dashboard = () => {
  const [batches, setBatches] = useState([
    { id: 'VAC-001', type: 'COVID-19', status: 'In Transit', temp: 4.2 },
    { id: 'VAC-002', type: 'Flu', status: 'Delivered', temp: 5.1 },
    { id: 'VAC-003', type: 'Polio', status: 'Alert', temp: 9.4 },
  ]);

  const forecastData = [
    { name: 'Region A', demand: 4000 },
    { name: 'Region B', demand: 3000 },
    { name: 'Region C', demand: 2000 },
    { name: 'Region D', demand: 2780 },
    { name: 'Region E', demand: 1890 },
  ];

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
            <p className="font-bold text-green-600 flex items-center gap-1">
              <Shield size={16} /> Verified
            </p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><Package /></div>
            <h3 className="font-semibold text-gray-700">Total Batches</h3>
          </div>
          <p className="text-4xl font-bold text-gray-900">1,284</p>
          <p className="text-sm text-green-600 mt-2">↑ 12% from last month</p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-red-100 text-red-600 rounded-lg"><AlertTriangle /></div>
            <h3 className="font-semibold text-gray-700">Active Alerts</h3>
          </div>
          <p className="text-4xl font-bold text-gray-900">3</p>
          <p className="text-sm text-red-600 mt-2">Requires immediate action</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg"><Activity /></div>
            <h3 className="font-semibold text-gray-700">System Health</h3>
          </div>
          <p className="text-4xl font-bold text-gray-900">99.9%</p>
          <p className="text-sm text-gray-500 mt-2">All nodes operational</p>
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
                  <tr key={batch.id} className="text-sm">
                    <td className="py-4 font-medium text-gray-900">{batch.id}</td>
                    <td className="py-4 text-gray-600">{batch.type}</td>
                    <td className={`py-4 font-bold ${batch.temp > 8 ? 'text-red-500' : 'text-green-600'}`}>
                      {batch.temp}°C
                    </td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        batch.status === 'Alert' ? 'bg-red-100 text-red-700' : 
                        batch.status === 'In Transit' ? 'bg-blue-100 text-blue-700' : 
                        'bg-green-100 text-green-700'
                      }`}>
                        {batch.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
