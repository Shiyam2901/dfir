import React, { useState } from 'react';
import { Terminal, Database, Activity, Cpu, Play, Search } from 'lucide-react';

const ForensicLab = () => {
  const [activeTab, setActiveTab] = useState('terminal');
  const [command, setCommand] = useState('');
  const [output, setOutput] = useState([
    "Welcome to the DFIR Cloud Forensic Lab.",
    "Attached Resources:",
    " - /dev/xvdf (Snapshot: snap-0123456789abcde)",
    " - /mnt/memdump/db-vm-04.raw",
    "",
    "Available tools: volatility, autopsy-cli, yara, tshark",
    "Type 'help' for more information."
  ]);

  const handleCommand = (e) => {
    e.preventDefault();
    if (!command.trim()) return;
    
    setOutput(prev => [...prev, `root@forensic-lab:~# ${command}`]);
    
    // Simple mock responses
    if (command.includes('volatility')) {
      setOutput(prev => [...prev, "Volatility Foundation Volatility Framework 2.6.1", "Analyzing memory dump...", "Malicious process 'crypto_miner' detected at PID 4432."]);
    } else if (command.includes('yara')) {
      setOutput(prev => [...prev, "YARA 4.2.0 scanning...", "Suspicious signature 'CoinMiner.A' matched in /dev/xvdf/tmp/payload.sh"]);
    } else {
      setOutput(prev => [...prev, `Command not found or simulated: ${command}`]);
    }
    
    setCommand('');
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <header className="mb-4">
        <h1 className="text-2xl font-bold text-white mb-2">Forensic Lab</h1>
        <p className="text-gray-400 text-sm">Secure, isolated environment for deep dive analysis</p>
      </header>

      <div className="flex gap-4 p-4 bg-secondary border border-border rounded-xl">
        <div className="flex items-center gap-3 pr-6 border-r border-border">
          <Database className="text-accent" size={24} />
          <div>
            <p className="text-xs text-gray-500">Attached Storage</p>
            <p className="text-sm font-bold text-white">snap-0123...</p>
          </div>
        </div>
        <div className="flex items-center gap-3 pr-6 border-r border-border">
          <Activity className="text-warning" size={24} />
          <div>
            <p className="text-xs text-gray-500">Memory Dump</p>
            <p className="text-sm font-bold text-white">db-vm-04.raw</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Cpu className="text-success" size={24} />
          <div>
            <p className="text-xs text-gray-500">Lab Instance</p>
            <p className="text-sm font-bold text-white">t3.large (Isolated)</p>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-secondary border border-border rounded-xl flex flex-col overflow-hidden min-h-[500px]">
        <div className="flex bg-primary border-b border-border text-sm">
          <button 
            className={`px-6 py-3 flex items-center gap-2 border-b-2 ${activeTab === 'terminal' ? 'border-accent text-accent bg-secondary' : 'border-transparent text-gray-400 hover:text-white'}`}
            onClick={() => setActiveTab('terminal')}
          >
            <Terminal size={16} /> Console
          </button>
          <button 
            className={`px-6 py-3 flex items-center gap-2 border-b-2 ${activeTab === 'tools' ? 'border-accent text-accent bg-secondary' : 'border-transparent text-gray-400 hover:text-white'}`}
            onClick={() => setActiveTab('tools')}
          >
            <Play size={16} /> Analysis Tools
          </button>
        </div>

        {activeTab === 'terminal' ? (
          <div className="flex-1 bg-[#050505] p-4 font-mono text-sm flex flex-col relative">
            <div className="flex-1 overflow-y-auto space-y-1 mb-12">
              {output.map((line, i) => (
                <div key={i} className={`${line.startsWith('root@') ? 'text-accent' : 'text-gray-300'}`}>
                  {line}
                </div>
              ))}
            </div>
            <form onSubmit={handleCommand} className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
              <span className="text-accent">root@forensic-lab:~#</span>
              <input 
                type="text" 
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none text-white font-mono focus:ring-0"
                autoFocus
              />
            </form>
          </div>
        ) : (
          <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-primary border border-border p-5 rounded-lg hover:border-accent transition-colors group cursor-pointer">
              <h3 className="font-bold text-white mb-2 flex items-center gap-2 group-hover:neon-text">
                <Search size={18} className="text-accent" /> Volatility Memory Forensics
              </h3>
              <p className="text-sm text-gray-400">Analyze the memory dump to identify malicious processes, injected code, and rootkits.</p>
            </div>
            <div className="bg-primary border border-border p-5 rounded-lg hover:border-accent transition-colors group cursor-pointer">
              <h3 className="font-bold text-white mb-2 flex items-center gap-2 group-hover:neon-text">
                <Search size={18} className="text-accent" /> Autopsy Disk Analysis
              </h3>
              <p className="text-sm text-gray-400">Perform complete file system analysis, carving, and timeline generation on the attached snapshot.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForensicLab;
