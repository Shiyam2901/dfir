import React, { useState } from 'react';
import { Shield, Users, Bell, Lock } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('security');

  return (
    <div className="space-y-6 max-w-4xl">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-2">Platform Settings</h1>
        <p className="text-gray-400 text-sm">Configure security rules, roles, and notifications</p>
      </header>

      <div className="flex gap-6">
        <div className="w-64 flex flex-col gap-2">
          <button 
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${activeTab === 'security' ? 'bg-secondary text-accent border border-border' : 'text-gray-400 hover:text-white hover:bg-secondary/50'}`}
            onClick={() => setActiveTab('security')}
          >
            <Shield size={18} /> Engine Rules
          </button>
          <button 
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${activeTab === 'users' ? 'bg-secondary text-accent border border-border' : 'text-gray-400 hover:text-white hover:bg-secondary/50'}`}
            onClick={() => setActiveTab('users')}
          >
            <Users size={18} /> User Roles
          </button>
          <button 
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${activeTab === 'notifications' ? 'bg-secondary text-accent border border-border' : 'text-gray-400 hover:text-white hover:bg-secondary/50'}`}
            onClick={() => setActiveTab('notifications')}
          >
            <Bell size={18} /> Notifications
          </button>
        </div>

        <div className="flex-1 bg-secondary border border-border rounded-xl p-6">
          {activeTab === 'security' && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-white mb-4">Security Automation Engine</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-primary rounded-lg border border-border">
                  <div>
                    <h3 className="font-bold text-white text-sm">Auto-Isolate Critical Threats</h3>
                    <p className="text-xs text-gray-400 mt-1">Automatically detach network from compromised workloads.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent shadow-[0_0_10px_rgba(0,240,255,0.2)]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-primary rounded-lg border border-border">
                  <div>
                    <h3 className="font-bold text-white text-sm">Snapshot on Detection</h3>
                    <p className="text-xs text-gray-400 mt-1">Trigger EBS snapshot when Falco rules match Critical level.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-primary rounded-lg border border-border">
                  <div>
                    <h3 className="font-bold text-white text-sm">Require MFA for Forensic Lab</h3>
                    <p className="text-xs text-gray-400 mt-1">Force 2FA before granting terminal access to isolated instances.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                  </label>
                </div>
              </div>
              
              <button className="bg-accent/10 border border-accent/50 text-accent px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/20 transition-all neon-border mt-4">
                Save Configurations
              </button>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-white mb-4">User Roles & Access</h2>
              <div className="space-y-3">
                <div className="p-4 bg-primary border border-border rounded-lg flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold">A</div>
                    <div>
                      <p className="text-sm font-bold text-white">admin (You)</p>
                      <p className="text-xs text-gray-400">Platform Administrator</p>
                    </div>
                  </div>
                  <span className="text-xs bg-primary border border-border px-2 py-1 rounded text-gray-400">Full Access</span>
                </div>
                <div className="p-4 bg-primary border border-border rounded-lg flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary text-gray-300 flex items-center justify-center font-bold">J</div>
                    <div>
                      <p className="text-sm font-bold text-white">jdoe</p>
                      <p className="text-xs text-gray-400">Tier 1 Analyst</p>
                    </div>
                  </div>
                  <span className="text-xs bg-primary border border-border px-2 py-1 rounded text-gray-400">Read Only</span>
                </div>
              </div>
              <button className="bg-secondary border border-border text-white px-4 py-2 rounded-lg text-sm font-medium hover:border-accent transition-all mt-4">
                + Add User
              </button>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-white mb-4">Alert Integrations</h2>
              <div className="space-y-4">
                <div className="p-4 bg-primary border border-border rounded-lg flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-white text-sm">Slack Webhook</h3>
                    <p className="text-xs text-gray-400 mt-1">Send alerts to #sec-incidents channel.</p>
                  </div>
                  <button className="text-accent text-sm hover:underline">Configure</button>
                </div>
                <div className="p-4 bg-primary border border-border rounded-lg flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-white text-sm">PagerDuty Integration</h3>
                    <p className="text-xs text-gray-400 mt-1">Trigger escalation policies for High severity incidents.</p>
                  </div>
                  <button className="text-accent text-sm hover:underline">Configure</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
