import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ShieldAlert, Terminal, Lock, HardDrive, Download } from 'lucide-react';
import { incidentsData } from '../data/mockData';

const IncidentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const incident = incidentsData.find(i => i.id === id) || incidentsData[0];

  return (
    <div className="space-y-6 max-w-5xl">
      <button 
        onClick={() => navigate('/incidents')}
        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm font-medium"
      >
        <ChevronLeft size={16} /> Back to Incidents
      </button>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-secondary p-6 rounded-xl border border-border">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold font-mono neon-text">{incident.id}</h1>
            <span className={`px-2 py-1 rounded text-xs font-medium border ${
              incident.severity === 'High' ? 'bg-danger/10 text-danger border-danger/30' :
              incident.severity === 'Medium' ? 'bg-warning/10 text-warning border-warning/30' :
              'bg-success/10 text-success border-success/30'
            }`}>
              {incident.severity} Severity
            </span>
          </div>
          <p className="text-gray-400">Resource: <span className="text-white font-mono">{incident.resource}</span> • Detected: {incident.time}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="flex items-center gap-2 bg-danger/10 hover:bg-danger/20 text-danger border border-danger/30 px-4 py-2 rounded-lg text-sm font-medium transition-all danger-border">
            <Lock size={16} /> Isolate Resource
          </button>
          <button className="flex items-center gap-2 bg-primary hover:bg-card text-gray-300 border border-border px-4 py-2 rounded-lg text-sm font-medium transition-all">
            <Download size={16} /> Collect Evidence
          </button>
          <button onClick={() => navigate('/forensic-lab')} className="flex items-center gap-2 bg-accent/10 hover:bg-accent/20 text-accent border border-accent/30 px-4 py-2 rounded-lg text-sm font-medium transition-all neon-border">
            <HardDrive size={16} /> Launch Forensic Lab
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-secondary border border-border rounded-xl p-0 overflow-hidden flex flex-col h-[500px]">
            <div className="bg-primary border-b border-border p-4 flex items-center justify-between">
              <h3 className="font-bold text-white flex items-center gap-2 text-sm">
                <Terminal size={16} className="text-accent"/> Terminal Logs
              </h3>
              <span className="text-xs text-gray-500 font-mono">Live Stream</span>
            </div>
            <div className="p-4 flex-1 overflow-y-auto font-mono text-sm space-y-2 bg-[#050505]">
              {incident.logs.map((log, i) => (
                <div key={i} className={`
                  ${log.includes('CRITICAL') ? 'text-danger' : log.includes('WARN') ? 'text-warning' : 'text-gray-400'}
                `}>
                  {log}
                </div>
              ))}
              {incident.status === 'Active' && (
                <div className="text-gray-500 flex items-center gap-2 mt-4 animate-pulse">
                  <span className="w-2 h-2 bg-gray-500 rounded-full" /> Awaiting new logs...
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-secondary border border-border rounded-xl p-6">
            <h3 className="font-bold text-white mb-4">Resource Metrics</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">CPU Usage</span>
                  <span className={parseInt(incident.metrics.cpu) > 80 ? 'text-danger' : 'text-accent'}>{incident.metrics.cpu}</span>
                </div>
                <div className="w-full bg-primary rounded-full h-2">
                  <div className={`h-2 rounded-full ${parseInt(incident.metrics.cpu) > 80 ? 'bg-danger' : 'bg-accent'}`} style={{ width: incident.metrics.cpu }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Memory Usage</span>
                  <span className={parseInt(incident.metrics.memory) > 80 ? 'text-danger' : 'text-accent'}>{incident.metrics.memory}</span>
                </div>
                <div className="w-full bg-primary rounded-full h-2">
                  <div className={`h-2 rounded-full ${parseInt(incident.metrics.memory) > 80 ? 'bg-danger' : 'bg-accent'}`} style={{ width: incident.metrics.memory }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-secondary border border-border rounded-xl p-6">
            <h3 className="font-bold text-white mb-4">Actions Timeline</h3>
            <div className="relative border-l border-border ml-3 space-y-6">
              <div className="relative pl-6">
                <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-danger"></span>
                <p className="text-sm font-medium text-white">Incident Detected</p>
                <p className="text-xs text-gray-500 mt-1">{incident.time}</p>
              </div>
              {incident.actions.map((action, i) => (
                <div key={i} className="relative pl-6">
                  <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-accent"></span>
                  <p className="text-sm font-medium text-white">{action}</p>
                  <p className="text-xs text-gray-500 mt-1">System automated</p>
                </div>
              ))}
              {incident.status === 'Active' && (
                <div className="relative pl-6 opacity-50">
                  <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full border-2 border-dashed border-gray-500 bg-primary"></span>
                  <p className="text-sm font-medium text-gray-400">Awaiting Analyst Response</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncidentDetails;
