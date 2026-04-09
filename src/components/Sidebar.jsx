import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ShieldAlert, Terminal, FileText, Settings, LogOut } from 'lucide-react';
import clsx from 'clsx';

const Sidebar = () => {
  const links = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Incidents', path: '/incidents', icon: ShieldAlert },
    { name: 'Forensic Lab', path: '/forensic-lab', icon: Terminal },
    { name: 'Logs & Analysis', path: '/logs', icon: FileText },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <div className="w-64 h-screen bg-secondary border-r border-border flex flex-col justify-between hidden md:flex">
      <div>
        <div className="p-6 flex items-center gap-3">
          <ShieldAlert className="text-accent" size={32} />
          <h1 className="text-xl font-bold font-mono neon-text tracking-wider text-white">DFIR CORE</h1>
        </div>
        <nav className="mt-6 flex flex-col gap-2 px-4">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
                  isActive 
                    ? 'bg-primary border border-accent text-accent neon-border font-medium' 
                    : 'text-gray-400 hover:text-white hover:bg-card'
                )
              }
            >
              <link.icon size={20} />
              {link.name}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="p-4 border-t border-border">
        <NavLink to="/login" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-danger hover:bg-card transition-colors duration-200">
          <LogOut size={20} />
          Logout
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
