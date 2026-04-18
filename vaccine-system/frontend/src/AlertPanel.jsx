import React from 'react';
import { AlertTriangle, XCircle } from 'lucide-react';

const AlertPanel = ({ alerts, onClose }) => {
  if (!alerts || alerts.length === 0) {
    return null;
  }

  return (
    <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6 rounded-md shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <AlertTriangle className="h-6 w-6 text-red-500 mr-3" />
          <h3 className="text-lg font-medium text-red-800">Urgent Alerts</h3>
        </div>
        {onClose && (
          <button onClick={onClose} className="text-red-500 hover:text-red-700 focus:outline-none">
            <XCircle className="h-5 w-5" />
          </button>
        )}
      </div>
      <div className="mt-2 text-sm text-red-700">
        <ul className="list-disc pl-5 space-y-1">
          {alerts.map((alert, index) => (
            <li key={index}>{alert.message}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AlertPanel;
