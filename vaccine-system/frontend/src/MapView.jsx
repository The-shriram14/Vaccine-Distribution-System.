import React from 'react';
import { Map as MapIcon } from 'lucide-react';

const MapView = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center h-64">
      <MapIcon size={48} className="text-blue-400 mb-4" />
      <h3 className="text-lg font-bold text-gray-700">Map View</h3>
      <p className="text-gray-500 text-center">Interactive map showing vaccine stock levels and routes will go here.</p>
    </div>
  );
};

export default MapView;
