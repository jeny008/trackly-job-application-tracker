import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { BriefcaseBusiness, LayoutDashboard, Plus, LogOut, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export default function Layout() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  const signOut = () => { logout(); navigate('/login'); };
  return <div className="app-shell"><aside className="sidebar"><div className="brand"><span className="brand-icon"><BriefcaseBusiness size={20}/></span><span>trackly<span className="brand-dot">.</span></span></div><div className="nav-label">WORKSPACE</div><nav><NavLink to="/dashboard"><LayoutDashboard size={18}/>Dashboard</NavLink><NavLink to="/applications/new"><Plus size={18}/>Add application</NavLink></nav><div className="sidebar-bottom"><div className="profile"><div className="avatar">{user?.name?.[0]?.toUpperCase() || 'U'}</div><div className="profile-copy"><strong>{user?.name}</strong><span>{user?.email}</span></div></div><button className="logout-btn" onClick={signOut}><LogOut size={17}/>Sign out</button></div></aside><main className="main-area"><header className="topbar"><div><span className="eyebrow">YOUR CAREER WORKSPACE</span><h1>Job applications</h1></div><div className="top-user"><span className="online-dot"/>Personal workspace <UserRound size={17}/></div></header><div className="page-content"><Outlet/></div></main></div>;
}
