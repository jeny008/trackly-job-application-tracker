import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('jobtracker_user')); } catch { return null; } });
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('jobtracker_token')));
  useEffect(() => {
    if (!localStorage.getItem('jobtracker_token')) { setLoading(false); return; }
    api.get('/auth/me').then(({ data }) => { setUser(data.user); localStorage.setItem('jobtracker_user', JSON.stringify(data.user)); }).catch(() => { setUser(null); }).finally(() => setLoading(false));
  }, []);
  const authenticate = async (path, payload) => {
    const { data } = await api.post(`/auth/${path}`, payload);
    localStorage.setItem('jobtracker_token', data.token); localStorage.setItem('jobtracker_user', JSON.stringify(data.user)); setUser(data.user); return data.user;
  };
  const logout = () => { localStorage.removeItem('jobtracker_token'); localStorage.removeItem('jobtracker_user'); setUser(null); };
  return <AuthContext.Provider value={{ user, loading, login: p => authenticate('login', p), register: p => authenticate('register', p), logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
