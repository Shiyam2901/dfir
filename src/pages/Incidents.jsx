import React from 'react';
import { useNavigate } from 'react-router-dom';
import { incidentsData } from '../data/mockData';
import { ShieldAlert, Search, Filter } from 'lucide-react';

const Incidents = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <header className="mb-8 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Incidents</h1>
          <p className="text-gray-400 text-sm">Manage and track security alerts</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Search incidents..." 
              className="bg-secondary border border-border rounded-lg py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent"
            />
          </div>
          <button className="flex items-center gap-2 bg-secondary border border-border px-4 py-2 rounded-lg text-sm text-gray-300 hover:text-white hover:border-accent transition-colors">
            <Filter size={16} /> Filter
          </button>
        </div>
      </header>

      <div className="bg-secondary border border-border rounded-xl flex flex-col overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-primary/50 text-gray-400 text-sm border-b border-border">
                <th className="p-4 font-medium">Incident ID</th>
                <th className="p-4 font-medium">Resource</th>
                <th className="p-4 font-medium">Severity</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Time Detected</th>
              </tr>
            </thead>
            <tbody>
              {incidentsData.map((incident) => (
                <tr 
                  key={incident.id} 
                  onClick={() => navigate(`/incidents/${incident.id}`)}
                  className="border-b border-border/50 hover:bg-card cursor-pointer transition-colors group"
                >
                  <td className="p-4">
                    <span className="font-mono text-accent font-semibold group-hover:neon-text transition-all">{incident.id}</span>
                  </td>
                  <td className="p-4 text-gray-300">{incident.resource}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium border ${
                      incident.severity === 'High' ? 'bg-danger/10 text-danger border-danger/30' :
                      incident.severity === 'Medium' ? 'bg-warning/10 text-warning border-warning/30' :
                      'bg-success/10 text-success border-success/30'
                    }`}>
                      {incident.severity}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`flex w-fit items-center gap-2 text-xs font-semibold px-2 py-1 rounded-full ${
                      incident.status === 'Active' ? 'text-danger bg-danger/10 border border-danger/20' : 
                      incident.status === 'Isolated' ? 'text-warning bg-warning/10 border border-warning/20' : 
                      'text-gray-400 bg-primary border border-border'
                    }`}>
                      {incident.status === 'Active' && <span className="w-1.5 h-1.5 rounded-full bg-danger animate-pulse" />}
                      {incident.status}
                    </span>
                  </td>
                  <td className="p-4 text-gray-400 text-sm">{incident.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Incidents;
