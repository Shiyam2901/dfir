import React, { useState, useEffect } from 'react';
import { Activity, ShieldAlert, CheckCircle, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { threatTrends, incidentsData } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

const MetricCard = ({ title, value, icon: Icon, colorClass, increase }) => (
  <div className="bg-secondary border border-border p-6 rounded-xl relative overflow-hidden group hover:border-gray-500 transition-colors">
    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-transparent to-${colorClass}/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:opacity-100 opacity-50 transition-opacity`} />
    <div className="flex justify-between items-start mb-4">
      <div>
        <p className="text-gray-400 text-sm font-medium mb-1">{title}</p>
        <h3 className={`text-4xl font-bold ${colorClass.includes('danger') ? 'danger-text' : (colorClass.includes('accent') ? 'neon-text' : '')}`}>{value}</h3>
      </div>
      <div className={`p-3 rounded-lg bg-primary border ${colorClass.includes('danger') ? 'border-danger/30 text-danger' : 'border-border text-gray-400'}`}>
        <Icon size={24} className={colorClass.includes('accent') ? 'text-accent' : ''} />
      </div>
    </div>
    {increase && (
      <div className="flex items-center text-sm">
        <span className="text-accent flex items-center mr-2">↑ {increase}</span>
        <span className="text-gray-500">from last hour</span>
      </div>
    )}
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeAlerts, setActiveAlerts] = useState(incidentsData.filter(i => i.status === 'Active').length);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      if(Math.random() > 0.7) {
        setActiveAlerts(prev => prev + 1);
        setTimeout(() => setActiveAlerts(prev => Math.max(0, prev - 1)), 5000);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Platform Overview</h1>
          <p className="text-gray-400 text-sm">Real-time threat monitoring and incident response</p>
        </div>
        <div className="flex items-center gap-2 text-sm bg-secondary px-4 py-2 rounded-full border border-border">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
          System Online
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard title="Total Incidents" value="124" icon={Activity} colorClass="text-white" increase="12%" />
        <MetricCard title="Active Threats" value={activeAlerts} icon={AlertTriangle} colorClass="text-danger" increase="3" />
        <MetricCard title="Resolved Cases" value="112" icon={CheckCircle} colorClass="text-success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-secondary border border-border rounded-xl p-6">
          <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <Activity className="text-accent" size={20} />
            Threat Activity Trends
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={threatTrends}>
                <defs>
                  <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff003c" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ff003c" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#666" tick={{fill: '#888'}} />
                <YAxis stroke="#666" tick={{fill: '#888'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111', borderColor: '#333', color: '#fff' }}
                  itemStyle={{ color: '#00f0ff' }}
                />
                <Area type="monotone" dataKey="active" stroke="#ff003c" fillOpacity={1} fill="url(#colorActive)" />
                <Area type="monotone" dataKey="resolved" stroke="#00f0ff" fillOpacity={1} fill="url(#colorResolved)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-secondary border border-border rounded-xl p-6">
          <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <ShieldAlert className="text-danger" size={20} />
            Recent Incidents
          </h2>
          <div className="space-y-4">
            {incidentsData.slice(0, 4).map(incident => (
              <div 
                key={incident.id} 
                className="bg-primary border border-border hover:border-accent p-4 rounded-lg cursor-pointer transition-colors"
                onClick={() => navigate(`/incidents/${incident.id}`)}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-mono text-sm font-bold text-white">{incident.id}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${incident.status === 'Active' ? 'bg-danger/20 text-danger border border-danger/50' : 'bg-primary border border-border text-gray-400'}`}>
                    {incident.status}
                  </span>
                </div>
                <p className="text-sm text-gray-400 truncate">{incident.logs[0]}</p>
                <p className="text-xs text-gray-500 mt-2">{incident.time} • {incident.resource}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
