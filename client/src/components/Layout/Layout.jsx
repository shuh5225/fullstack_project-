import { Outlet, NavLink } from 'react-router-dom'

const NAV = [
  { to: '/dashboard', label: 'Dashboard',      icon: <GridIcon /> },
  { to: '/roadmaps',  label: 'Roadmaps',       icon: <MapIcon /> },
  { to: '/quiz',      label: 'Practice Quiz',  icon: <ClockIcon /> },
  { to: '/wiki',      label: 'Interview Wiki', icon: <ListIcon /> },
  { to: '/resume',    label: 'Resume Builder', icon: <FileIcon /> },
]

export default function Layout() {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 bg-navy-800 flex flex-col">
        <div className="px-5 py-5 border-b border-white/10">
          <p className="text-white font-medium text-sm leading-tight">PlacementPrep</p>
          <p className="text-white/40 text-xs mt-0.5">Placement Portal</p>
        </div>

        <nav className="flex-1 py-3 overflow-y-auto">
          <p className="text-white/30 text-[10px] uppercase tracking-widest px-5 pt-2 pb-1">Main</p>
          {NAV.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-5 py-2.5 text-sm border-l-2 transition-colors
                 ${isActive
                   ? 'bg-blue-500/20 border-blue-400 text-white font-medium'
                   : 'border-transparent text-white/60 hover:bg-white/5 hover:text-white/90'}`
              }
            >
              <span className="w-4 h-4 flex-shrink-0">{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="px-4 py-4 border-t border-white/10">
          <p className="text-white/50 text-xs text-center">Placement Portal v1.0</p>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function GridIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
}
function MapIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" d="M4 6h16M4 12h10M4 18h7"/></svg>
}
function ClockIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="12" r="9"/><path strokeLinecap="round" d="M12 8v4l2.5 2.5"/></svg>
}
function ListIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
}
function FileIcon() {
  return <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><rect x="5" y="3" width="14" height="18" rx="2"/><path strokeLinecap="round" d="M9 7h6M9 11h6M9 15h4"/></svg>
}
