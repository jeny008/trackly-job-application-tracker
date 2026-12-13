import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import JobForm from '../components/JobForm';
import api from '../services/api';
export default function ApplicationEditor({ edit = false }) {
  const { id } = useParams(); const navigate = useNavigate(); const [job, setJob] = useState(null); const [loading, setLoading] = useState(edit); const [busy, setBusy] = useState(false); const [error, setError] = useState('');
  useEffect(() => { if (edit) api.get('/jobs').then(({ data }) => { const found = data.jobs.find(item => item._id === id); if (!found) throw new Error('Application not found.'); setJob(found); }).catch(e => setError(e.response?.data?.message || e.message || 'Unable to load application.')).finally(() => setLoading(false)); }, [edit, id]);
  const save = async payload => { setBusy(true); try { if (edit) await api.put(`/jobs/${id}`, payload); else await api.post('/jobs', payload); navigate('/dashboard'); } finally { setBusy(false); } };
  if (loading) return <div className="screen-loader">Loading application…</div>;
  return <div className="editor-page"><Link to="/dashboard" className="back-link"><ArrowLeft size={17}/>Back to dashboard</Link><div className="editor-heading"><span className="eyebrow">{edit ? 'UPDATE YOUR RECORD' : 'NEW OPPORTUNITY'}</span><h2>{edit ? 'Edit application' : 'Add an application'}</h2><p className="muted">{edit ? 'Keep the details current as your process moves forward.' : 'Capture the details now. You can update the status anytime.'}</p></div>{error ? <div className="alert-error">{error}</div> : <JobForm value={job || undefined} onSubmit={save} busy={busy} submitLabel={edit ? 'Save changes' : 'Add application'}/>}</div>;
}
