import React from 'react';
import { Search, Filter, Download } from 'lucide-react';
import { mockLogs } from '../data/mockData';

const LogsAnalysis = () => {
  return (
    <div className="space-y-6">
      <header className="mb-8 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Logs & Analysis</h1>
          <p className="text-gray-400 text-sm">Centralized log aggregation and threat hunting</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 bg-secondary border border-border px-4 py-2 rounded-lg text-sm text-gray-300 hover:text-white hover:border-accent transition-colors">
            <Download size={16} /> Export Logs
          </button>
        </div>
      </header>

      <div className="bg-secondary border border-border rounded-xl p-4 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Search queries (e.g. source:falco AND level:CRITICAL)..." 
            className="w-full bg-primary border border-border rounded-lg py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent"
          />
        </div>
        <div className="flex gap-4">
          <select className="bg-primary border border-border rounded-lg py-2 px-4 text-sm text-gray-300 focus:outline-none focus:border-accent">
            <option>All Sources</option>
            <option>falco</option>
            <option>vpc-flow</option>
            <option>k8s-audit</option>
          </select>
          <select className="bg-primary border border-border rounded-lg py-2 px-4 text-sm text-gray-300 focus:outline-none focus:border-accent">
            <option>All Severities</option>
            <option>CRITICAL</option>
            <option>WARN</option>
            <option>INFO</option>
          </select>
        </div>
      </div>

      <div className="bg-secondary border border-border rounded-xl flex flex-col overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-primary/50 text-gray-400 text-sm border-b border-border">
                <th className="p-4 font-medium w-48">Timestamp</th>
                <th className="p-4 font-medium w-32">Level</th>
                <th className="p-4 font-medium w-32">Source</th>
                <th className="p-4 font-medium">Message</th>
              </tr>
            </thead>
            <tbody className="font-mono text-sm">
              {mockLogs.map((log) => (
                <tr 
                  key={log.id} 
                  className="border-b border-border/50 hover:bg-card transition-colors"
                >
                  <td className="p-4 text-gray-500">{log.time}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      log.level === 'CRITICAL' ? 'text-danger bg-danger/10' :
                      log.level === 'WARN' ? 'text-warning bg-warning/10' :
                      'text-success bg-success/10'
                    }`}>
                      {log.level}
                    </span>
                  </td>
                  <td className="p-4 text-accent">{log.source}</td>
                  <td className="p-4 text-gray-300">{log.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LogsAnalysis;
