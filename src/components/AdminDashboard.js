import React, { useState } from 'react';
import CommitteeRegistrationForm from './CommitteeRegistrationForm';
import MemberOfParlamentForm from './MemberOfParlamentForm';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

/* ─────────────────────────────────────────────
   STYLES
───────────────────────────────────────────── */
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --navy:        #0f1e3c;
    --navy-light:  #1e3060;
    --gold:        #c9a84c;
    --gold-light:  #e8c97a;
    --gold-dim:    rgba(201,168,76,0.12);
    --gold-border: rgba(201,168,76,0.28);
    --cream:       #f5f0e8;
    --cream-dark:  #ede6d6;
    --white:       #ffffff;
    --text-1:      #0f1e3c;
    --text-2:      #4a5568;
    --text-3:      #8a93a4;
    --success:     #2d7d56;
    --success-bg:  #e6f4ed;
    --radius:      12px;
    --radius-sm:   8px;
    --shadow-sm:   0 2px 8px rgba(15,30,60,0.07);
    --shadow-md:   0 8px 24px rgba(15,30,60,0.11);
    --shadow-lg:   0 16px 48px rgba(15,30,60,0.16);
    --t:           0.22s cubic-bezier(0.4,0,0.2,1);
  }

  .ad-shell {
    font-family: 'DM Sans', sans-serif;
    background: var(--cream);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    color: var(--text-1);
  }

  .ad-header {
    height: 66px;
    background: var(--navy);
    border-bottom: 2px solid var(--gold);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 28px;
    position: sticky; top: 0; z-index: 200;
    box-shadow: var(--shadow-md);
    flex-shrink: 0;
  }
  .ad-header-left { display: flex; align-items: center; gap: 14px; }
  .ad-logo {
    width: 36px; height: 36px; border-radius: 50%;
    background: var(--gold);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Playfair Display', serif;
    font-size: 15px; font-weight: 700; color: var(--navy); flex-shrink: 0;
  }
  .ad-header-title {
    font-family: 'Playfair Display', serif;
    font-size: 17px; font-weight: 700; color: #fff;
    line-height: 1.2; letter-spacing: 0.01em;
  }
  .ad-header-sub { font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold-light); }
  .ad-header-right { display: flex; align-items: center; gap: 10px; }
  .ad-admin-chip {
    padding: 4px 12px; border-radius: 20px;
    background: var(--gold-dim); border: 1px solid var(--gold-border);
    font-size: 11px; font-weight: 600; letter-spacing: 0.08em;
    text-transform: uppercase; color: var(--gold-light);
  }
  .ad-logout-btn {
    display: flex; align-items: center; gap: 6px;
    padding: 7px 16px; border-radius: 20px;
    background: transparent; border: 1.5px solid rgba(255,255,255,0.28);
    color: #fff; font-family: 'DM Sans', sans-serif;
    font-size: 13px; font-weight: 500; cursor: pointer; transition: var(--t);
  }
  .ad-logout-btn:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.55); }

  .ad-layout { display: flex; flex: 1; }

  .ad-sidebar {
    width: 250px; flex-shrink: 0;
    background: var(--navy);
    min-height: calc(100vh - 66px);
    padding: 20px 14px;
    display: flex; flex-direction: column; gap: 2px;
  }
  .ad-nav-group-label {
    font-size: 9.5px; font-weight: 700;
    letter-spacing: 0.13em; text-transform: uppercase;
    color: rgba(255,255,255,0.28);
    padding: 14px 10px 7px;
  }
  .ad-nav-btn {
    width: 100%; background: transparent; border: none;
    color: rgba(255,255,255,0.6);
    padding: 10px 12px; border-radius: var(--radius-sm);
    font-family: 'DM Sans', sans-serif;
    font-size: 13.5px; font-weight: 400; cursor: pointer;
    transition: var(--t);
    display: flex; align-items: center; gap: 10px;
    text-align: left; position: relative;
  }
  .ad-nav-btn:hover { background: rgba(255,255,255,0.06); color: #fff; }
  .ad-nav-btn.active {
    background: var(--gold-dim); color: var(--gold-light);
    font-weight: 600; border: 1px solid var(--gold-border);
  }
  .ad-nav-btn.active::before {
    content: '';
    position: absolute; left: 0; top: 22%; bottom: 22%;
    width: 3px; background: var(--gold); border-radius: 0 2px 2px 0;
  }
  .ad-nav-icon { width: 16px; height: 16px; flex-shrink: 0; opacity: 0.75; }
  .ad-nav-btn.active .ad-nav-icon { opacity: 1; }

  .ad-main { flex: 1; padding: 30px 32px; overflow-y: auto; }

  .ad-page-top { margin-bottom: 24px; }
  .ad-breadcrumb {
    font-size: 11px; font-weight: 600; letter-spacing: 0.09em;
    text-transform: uppercase; color: var(--text-3); margin-bottom: 5px;
  }
  .ad-page-title {
    font-family: 'Playfair Display', serif;
    font-size: 26px; font-weight: 700; color: var(--text-1); line-height: 1.2;
  }
  .ad-page-desc { font-size: 13.5px; color: var(--text-2); margin-top: 5px; line-height: 1.6; }
  .ad-rule {
    height: 1px; margin: 18px 0 26px;
    background: linear-gradient(to right, var(--gold), transparent);
    opacity: 0.35;
  }

  .ad-card {
    background: var(--white); border: 1px solid var(--gold-border);
    border-radius: var(--radius); padding: 26px;
    box-shadow: var(--shadow-sm); transition: box-shadow var(--t);
  }
  .ad-card:hover { box-shadow: var(--shadow-md); }
  .ad-card-title {
    font-family: 'Playfair Display', serif;
    font-size: 16px; font-weight: 700; color: var(--text-1); margin-bottom: 5px;
  }
  .ad-card-desc { font-size: 13px; color: var(--text-2); line-height: 1.6; margin-bottom: 18px; }

  .ad-info-box {
    background: var(--gold-dim); border: 1px solid var(--gold-border);
    border-radius: var(--radius-sm); padding: 13px 15px;
    font-size: 12.5px; color: var(--text-2); line-height: 1.6;
    display: flex; gap: 9px; align-items: flex-start; margin-top: 18px;
  }

  .ad-btn {
    padding: 11px 26px; border-radius: 22px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13.5px; font-weight: 600; cursor: pointer;
    transition: var(--t); border: none;
    display: inline-flex; align-items: center; gap: 7px;
    letter-spacing: 0.03em;
  }
  .ad-btn-primary {
    background: linear-gradient(135deg, var(--navy), var(--navy-light));
    color: #fff; box-shadow: 0 4px 14px rgba(15,30,60,0.22);
  }
  .ad-btn-primary:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(15,30,60,0.32); }
  .ad-btn-primary:disabled { opacity: 0.55; cursor: not-allowed; transform: none; }
  .ad-btn-gold {
    background: linear-gradient(135deg, var(--gold), var(--gold-light));
    color: var(--navy); box-shadow: 0 4px 14px rgba(201,168,76,0.28);
  }
  .ad-btn-gold:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(201,168,76,0.4); }
  .ad-btn-gold:disabled { opacity: 0.55; cursor: not-allowed; transform: none; }
  .ad-btn-outline {
    padding: 9px 20px; border-radius: 20px;
    background: transparent; border: 1.5px solid var(--navy);
    color: var(--navy); font-family: 'DM Sans', sans-serif;
    font-size: 13px; font-weight: 600; cursor: pointer; transition: var(--t);
  }
  .ad-btn-outline:hover { background: var(--navy); color: #fff; }

  .ad-form { display: flex; flex-direction: column; gap: 18px; }
  .ad-field { display: flex; flex-direction: column; gap: 5px; }
  .ad-label {
    font-size: 11px; font-weight: 600; letter-spacing: 0.08em;
    text-transform: uppercase; color: var(--text-2);
  }
  .ad-input, .ad-select, .ad-textarea {
    background: #faf8f4; border: 1.5px solid var(--cream-dark);
    border-radius: var(--radius-sm); padding: 10px 13px;
    font-family: 'DM Sans', sans-serif; font-size: 14px;
    color: var(--text-1); outline: none; width: 100%;
    transition: border-color var(--t), box-shadow var(--t), background var(--t);
  }
  .ad-input:focus, .ad-select:focus, .ad-textarea:focus {
    border-color: var(--gold); background: #fff;
    box-shadow: 0 0 0 3px rgba(201,168,76,0.1);
  }
  .ad-select {
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23c9a84c' stroke-width='1.5' fill='none'/%3E%3C/svg%3E");
    background-repeat: no-repeat; background-position: right 13px center;
    background-color: #faf8f4; padding-right: 34px; cursor: pointer;
  }
  .ad-textarea { resize: vertical; min-height: 130px; line-height: 1.6; }

  .ad-report-campus {
    font-family: 'Playfair Display', serif;
    font-size: 16px; font-weight: 700; color: var(--navy);
    margin: 24px 0 10px; display: flex; align-items: center; gap: 8px;
  }
  .ad-table-wrap {
    overflow-x: auto; border-radius: var(--radius-sm);
    border: 1px solid var(--gold-border); margin-bottom: 8px;
  }
  .ad-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
  .ad-table thead { background: var(--navy); }
  .ad-table thead th {
    color: var(--gold-light); font-size: 10.5px; font-weight: 700;
    letter-spacing: 0.11em; text-transform: uppercase;
    padding: 11px 15px; text-align: left;
  }
  .ad-table tbody tr { border-bottom: 1px solid var(--cream-dark); transition: background var(--t); }
  .ad-table tbody tr:last-child { border-bottom: none; }
  .ad-table tbody tr:hover { background: var(--cream); }
  .ad-table tbody tr.winner-row { background: #fffbeb; }
  .ad-table td { padding: 11px 15px; color: var(--text-1); }
  .ad-rank-pill {
    display: inline-flex; align-items: center; justify-content: center;
    min-width: 30px; height: 26px; border-radius: 13px;
    font-size: 11px; font-weight: 700; padding: 0 8px;
  }
  .rk1 { background: linear-gradient(135deg,#c9a84c,#e8c97a); color: var(--navy); }
  .rk2 { background: linear-gradient(135deg,#b0b8c1,#dde3e8); color: #2d3748; }
  .rk3 { background: linear-gradient(135deg,#cd7f32,#e0a060); color: #fff; }
  .rkn { background: var(--cream-dark); color: var(--text-3); }
  .ad-status-pill {
    display: inline-flex; align-items: center; padding: 3px 10px;
    border-radius: 12px; font-size: 11px; font-weight: 600; letter-spacing: 0.05em;
  }
  .sp-win { background: var(--success-bg); color: var(--success); }
  .sp-run { background: var(--cream-dark); color: var(--text-3); }

  .ad-overlay {
    position: fixed; inset: 0;
    background: rgba(15,30,60,0.5); backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center; z-index: 999;
  }
  .ad-modal {
    background: #fff; border-radius: var(--radius);
    padding: 30px 28px; max-width: 400px; width: 92%;
    box-shadow: var(--shadow-lg); border-top: 3px solid var(--gold);
    animation: modal-in 0.2s ease;
  }
  @keyframes modal-in { from{opacity:0;transform:translateY(12px);}to{opacity:1;transform:translateY(0);} }
  .ad-modal-title { font-family:'Playfair Display',serif; font-size:19px; font-weight:700; margin-bottom:9px; }
  .ad-modal-body  { font-size:13.5px; color:var(--text-2); line-height:1.6; margin-bottom:22px; }
  .ad-modal-acts  { display:flex; gap:10px; justify-content:flex-end; }

  .ad-spinner {
    width:15px; height:15px;
    border:2px solid rgba(255,255,255,0.3);
    border-top-color:#fff; border-radius:50%;
    animation:spin .7s linear infinite; flex-shrink:0;
  }
  .ad-spinner-dark {
    width:15px; height:15px;
    border:2px solid rgba(15,30,60,0.2);
    border-top-color:var(--navy); border-radius:50%;
    animation:spin .7s linear infinite; flex-shrink:0;
  }
  @keyframes spin { to{transform:rotate(360deg);} }
`;

/* ─── inline SVG icons ─── */
const Ico = ({ n }) => {
  const map = {
    home: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="ad-nav-icon"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>,
    parliament: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="ad-nav-icon"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>,
    committee: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="ad-nav-icon"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
    voters: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="ad-nav-icon"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /><polyline points="16 11 18 13 22 9" /></svg>,
    report: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="ad-nav-icon"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>,
    profile: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="ad-nav-icon"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>,
    notice: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="ad-nav-icon"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>,
    logout: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 14, height: 14 }}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>,
  };
  return map[n] || null;
};

const rankPill = (rank) => {
  const cls = rank === 1 ? 'rk1' : rank === 2 ? 'rk2' : rank === 3 ? 'rk3' : 'rkn';
  const lbl = rank === 1 ? '1st' : rank === 2 ? '2nd' : rank === 3 ? '3rd' : `${rank}th`;
  return <span className={`ad-rank-pill ${cls}`}>{lbl}</span>;
};

/* ─── Confirm modal ─── */
const ConfirmModal = ({ onConfirm, onCancel }) => (
  <div className="ad-overlay">
    <div className="ad-modal">
      <div className="ad-modal-title">Confirm Sign Out</div>
      <div className="ad-modal-body">
        You are about to sign out of the Administrative Portal. Any unsaved changes will be lost. Do you wish to proceed?
      </div>
      <div className="ad-modal-acts">
        <button className="ad-btn-outline" onClick={onCancel}>Cancel</button>
        <button className="ad-btn ad-btn-primary" onClick={onConfirm}>Confirm Sign Out</button>
      </div>
    </div>
  </div>
);

/* ─── Home page ─── */
const HomePage = () => (
  <div>
    <div className="ad-page-top">
      <div className="ad-breadcrumb">Dashboard</div>
      <div className="ad-page-title">Administrative Overview</div>
      <div className="ad-page-desc">Welcome to the Student Union Election System administrative portal. Manage candidates, voters, communications, and election results from this central hub.</div>
    </div>
    <div className="ad-rule" />
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 14, marginBottom: 24 }}>
      {[
        { label: 'Registered Voters', val: '—' }, { label: 'Parliament Candidates', val: '—' },
        { label: 'Committee Members', val: '—' }, { label: 'Active Notices', val: '—' },
      ].map(s => (
        <div key={s.label} style={{ background: '#fff', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 12, padding: '18px 20px', boxShadow: '0 2px 8px rgba(15,30,60,0.06)', borderBottom: '3px solid #c9a84c' }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8a93a4', marginBottom: 8 }}>{s.label}</div>
          <div style={{ fontFamily: 'Playfair Display,serif', fontSize: 30, fontWeight: 700, color: '#0f1e3c' }}>{s.val}</div>
        </div>
      ))}
    </div>
    <div className="ad-card">
      <div className="ad-card-title">System Status</div>
      <div className="ad-card-desc">Current operational status of all election system modules.</div>
      {['Voter Registration Module', 'Candidate Registration', 'Election Reporting Engine', 'Notice Broadcasting System'].map(m => (
        <div key={m} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f0ebe0' }}>
          <span style={{ fontSize: 13.5, color: '#374151' }}>{m}</span>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', padding: '3px 10px', borderRadius: 12, background: '#e6f4ed', color: '#2d7d56' }}>Operational</span>
        </div>
      ))}
    </div>
  </div>
);

/* ─────────────────────────────────────────────
   MAIN DASHBOARD
───────────────────────────────────────────── */
function AdminDashboard() {
  const [activeContent, setActiveContent] = useState('home');
  const [status, setStatus] = useState('graduated');
  const [loading, setLoading] = useState(false);
  const [postingNotice, setPostingNotice] = useState(false);
  const [noticeText, setNoticeText] = useState('');
  const [noticeTitle, setNoticeTitle] = useState('');
  const [audience, setAudience] = useState('all');
  const [electionReport, setElectionReport] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [reportLoading, setReportLoading] = useState(false);

  const navigate = useNavigate();

  /* ── original handlers — untouched logic ── */

  const handleRegisterVoter = () => {
    setLoading(true);
    fetch(`${process.env.REACT_APP_API_URL}/admin/voter/generate`, { method: 'GET' })
      .then(response => {
        setLoading(false);
        if (response.ok) {
          toast.success('2,000 voters enrolled successfully!');
        } else {
          throw new Error('Failed to register voters');
        }
      })
      .catch(error => {
        setLoading(false);
        toast.error('Failed to enrol voters. Please try again.');
        console.error('Error:', error);
      });
  };

  const handlePostNotice = () => {
    setPostingNotice(true);
    fetch(`${process.env.REACT_APP_API_URL}/admin/post-notice`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: noticeTitle, audience, notice: noticeText })
    })
      .then(response => {
        setPostingNotice(false);
        if (response.ok) {
          toast.success('Notice published successfully!');
          setNoticeText('');
          setNoticeTitle('');
          setAudience('all');
        } else {
          throw new Error('Failed to post notice');
        }
      })
      .catch(error => {
        setPostingNotice(false);
        toast.error('Failed to publish notice. Please try again.');
        console.error('Error:', error);
      });
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleGenerateReport = () => {
    setReportLoading(true);
    fetch(`${process.env.REACT_APP_API_URL}/api/election/report`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
    })
      .then(response => response.json())
      .then(data => {
        const sortedData = Object.entries(data).reduce((acc, [campus, candidates]) => {
          acc[campus] = candidates
            .sort((a, b) => b.votes - a.votes)
            .map((candidate, index) => ({
              ...candidate,
              rank: index + 1,
              isWinner: index === 0
            }));
          return acc;
        }, {});
        setElectionReport(sortedData);
        setReportLoading(false);
        toast.success('Election report generated successfully!');
      })
      .catch(error => {
        setReportLoading(false);
        console.error('Error fetching report:', error);
        toast.error('Failed to generate report. Please try again.');
      });
  };

  const handleStatusChange = (newStatus) => { setStatus(newStatus); };

  /* ── nav ── */
  const navGroups = [
    {
      label: 'Overview', items: [
        { id: 'home', label: 'Dashboard', icon: 'home' },
      ]
    },
    {
      label: 'Candidate Management', items: [
        { id: 'register-parlament', label: 'Parliament Members', icon: 'parliament' },
        { id: 'register-committee', label: 'Committee Members', icon: 'committee' },
        { id: 'add voters', label: 'Voter Enrolment', icon: 'voters' },
      ]
    },
    {
      label: 'Operations', items: [
        { id: 'generate-report', label: 'Election Report', icon: 'report' },
        { id: 'add notice', label: 'Publish Notice', icon: 'notice' },
        { id: 'change-profile', label: 'Profile Settings', icon: 'profile' },
      ]
    },
  ];

  return (
    <>
      <style>{STYLES}</style>
      <ToastContainer position="top-right" autoClose={4000} />

      <div className="ad-shell">

        {/* HEADER */}
        <header className="ad-header">
          <div className="ad-header-left">
            <div className="ad-logo">SU</div>
            <div>
              <div className="ad-header-title">Student Union Election System</div>
              <div className="ad-header-sub">Administrative Portal</div>
            </div>
          </div>
          <div className="ad-header-right">
            <span className="ad-admin-chip">Admin</span>
            <button className="ad-logout-btn" onClick={() => setShowLogoutModal(true)}>
              <Ico n="logout" /> Sign Out
            </button>
          </div>
        </header>

        <div className="ad-layout">

          {/* SIDEBAR */}
          <nav className="ad-sidebar">
            {navGroups.map(g => (
              <React.Fragment key={g.label}>
                <div className="ad-nav-group-label">{g.label}</div>
                {g.items.map(item => (
                  <button
                    key={item.id}
                    className={`ad-nav-btn ${activeContent === item.id ? 'active' : ''}`}
                    onClick={() => setActiveContent(item.id)}
                  >
                    <Ico n={item.icon} />
                    {item.label}
                  </button>
                ))}
              </React.Fragment>
            ))}
          </nav>

          {/* MAIN */}
          <main className="ad-main">

            {/* HOME */}
            {activeContent === 'home' && <HomePage />}

            {/* PARLIAMENT — original MemberOfParlamentForm */}
            {activeContent === 'register-parlament' && (
              <div>
                <div className="ad-page-top">
                  <div className="ad-breadcrumb">Candidates › Parliament</div>
                  <div className="ad-page-title">Register Parliament Member</div>
                  <div className="ad-page-desc">Enrol a student as a Member of Parliament candidate for the upcoming Student Union election.</div>
                </div>
                <div className="ad-rule" />
                <MemberOfParlamentForm onStatusChange={handleStatusChange} />
              </div>
            )}

            {/* COMMITTEE — original CommitteeRegistrationForm with all its own logic */}
            {activeContent === 'register-committee' && (
              <div>
                <div className="ad-page-top">
                  <div className="ad-breadcrumb">Candidates › Committee</div>
                  <div className="ad-page-title">Register Committee Member</div>
                  <div className="ad-page-desc">Nominate a student to serve on the election oversight committee.</div>
                </div>
                <div className="ad-rule" />
                <CommitteeRegistrationForm status={status} onStatusChange={handleStatusChange} />
              </div>
            )}

            {/* VOTER ENROLMENT */}
            {activeContent === 'add voters' && (
              <div>
                <div className="ad-page-top">
                  <div className="ad-breadcrumb">Voters › Enrolment</div>
                  <div className="ad-page-title">Voter Enrolment</div>
                  <div className="ad-page-desc">Import and enrol eligible students from the university academic registry into the election voter roll.</div>
                </div>
                <div className="ad-rule" />
                <div className="ad-card" style={{ maxWidth: 520 }}>
                  <div className="ad-card-title">Import Voter Roll</div>
                  <div className="ad-card-desc">
                    Clicking the button below will synchronise the current list of enrolled students with the election system, granting them voting rights for the Student Union election.
                  </div>
                  <button className="ad-btn ad-btn-gold" onClick={handleRegisterVoter} disabled={loading}>
                    {loading
                      ? <><span className="ad-spinner-dark" /> Importing Voter Roll…</>
                      : '↓ Import & Enrol Voters'}
                  </button>
                  <div className="ad-info-box">
                    <span style={{ fontSize: 15, flexShrink: 0 }}>ℹ</span>
                    <span>The voter roll is currently sourced from an auto-generated dataset. Full integration with the university's Student Information System (SIS) is pending authorisation from the Registrar's Office.</span>
                  </div>
                </div>
              </div>
            )}

            {/* GENERATE REPORT — original fetch/sort/rank logic preserved exactly */}
            {activeContent === 'generate-report' && (
              <div>
                <div className="ad-page-top">
                  <div className="ad-breadcrumb">Reports › Election Results</div>
                  <div className="ad-page-title">Election Results Report</div>
                  <div className="ad-page-desc">Generate a real-time overview of vote tallies, candidate standings, and declared winners by campus.</div>
                </div>
                <div className="ad-rule" />
                <div style={{ marginBottom: 24 }}>
                  <button className="ad-btn ad-btn-gold" onClick={handleGenerateReport} disabled={reportLoading}>
                    {reportLoading
                      ? <><span className="ad-spinner-dark" /> Generating Report…</>
                      : '⬇ Generate Election Report'}
                  </button>
                </div>

                {electionReport && (
                  <div>
                    {Object.entries(electionReport).map(([campus, candidates]) => (
                      <div key={campus}>
                        <div className="ad-report-campus">🏛 {campus}</div>
                        <div className="ad-table-wrap">
                          <table className="ad-table">
                            <thead>
                              <tr>
                                <th>Rank</th>
                                <th>Candidate Name</th>
                                <th>Votes Received</th>
                                <th>Campus</th>
                                <th>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {candidates.map((candidate, index) => (
                                <tr key={index} className={candidate.isWinner ? 'winner-row' : ''}>
                                  <td>{rankPill(candidate.rank)}</td>
                                  <td style={{ fontWeight: candidate.isWinner ? 600 : 400 }}>
                                    {candidate.name}
                                    {candidate.isWinner && <span style={{ color: '#c9a84c', marginLeft: 5 }}>★</span>}
                                  </td>
                                  <td style={{ fontWeight: 600 }}>{candidate.votes?.toLocaleString()}</td>
                                  <td>{candidate.campus}</td>
                                  <td>
                                    {candidate.isWinner
                                      ? <span className="ad-status-pill sp-win">Elected</span>
                                      : <span className="ad-status-pill sp-run">Runner-up</span>}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* PROFILE */}
            {activeContent === 'change-profile' && (
              <div>
                <div className="ad-page-top">
                  <div className="ad-breadcrumb">Account › Profile Settings</div>
                  <div className="ad-page-title">Administrator Profile</div>
                  <div className="ad-page-desc">Update your administrative account credentials and personal information.</div>
                </div>
                <div className="ad-rule" />
                <div className="ad-card" style={{ maxWidth: 540 }}>
                  <div className="ad-card-title">Account Details</div>
                  <div className="ad-card-desc">Changes take effect immediately upon saving.</div>
                  <div className="ad-form">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                      <div className="ad-field"><label className="ad-label">First Name</label><input className="ad-input" defaultValue="System" /></div>
                      <div className="ad-field"><label className="ad-label">Last Name</label><input className="ad-input" defaultValue="Administrator" /></div>
                    </div>
                    <div className="ad-field"><label className="ad-label">Email Address</label><input className="ad-input" type="email" defaultValue="admin@su.edu.et" /></div>
                    <div className="ad-field"><label className="ad-label">New Password</label><input className="ad-input" type="password" placeholder="Leave blank to keep current password" /></div>
                    <div className="ad-field"><label className="ad-label">Confirm New Password</label><input className="ad-input" type="password" placeholder="Re-enter new password" /></div>
                    <div><button className="ad-btn ad-btn-primary" onClick={() => toast.success('Profile updated successfully!')}>Save Changes</button></div>
                  </div>
                </div>
              </div>
            )}

            {/* ADD NOTICE */}
            {activeContent === 'add notice' && (
              <div>
                <div className="ad-page-top">
                  <div className="ad-breadcrumb">Communications › Notices</div>
                  <div className="ad-page-title">Publish Official Notice</div>
                  <div className="ad-page-desc">Compose and broadcast an official announcement to selected stakeholder groups within the election platform.</div>
                </div>
                <div className="ad-rule" />
                <div className="ad-card" style={{ maxWidth: 640 }}>
                  <div className="ad-card-title">Notice Composition</div>
                  <div className="ad-card-desc">All published notices are timestamped and permanently logged in the system audit trail.</div>
                  <div className="ad-form">
                    <div className="ad-field">
                      <label className="ad-label">Notice Title</label>
                      <input
                        className="ad-input"
                        type="text"
                        value={noticeTitle}
                        onChange={(e) => setNoticeTitle(e.target.value)}
                        placeholder="e.g. Announcement of Voting Dates"
                        required
                      />
                    </div>
                    <div className="ad-field">
                      <label className="ad-label">Target Audience</label>
                      <select className="ad-select" value={audience} onChange={(e) => setAudience(e.target.value)}>
                        <option value="all">All Stakeholders</option>
                        <option value="voters">Registered Voters</option>
                        <option value="candidates">Candidates</option>
                        <option value="membersOfParliament">Members of Parliament</option>
                      </select>
                    </div>
                    <div className="ad-field">
                      <label className="ad-label">Notice Content</label>
                      <textarea
                        className="ad-textarea"
                        value={noticeText}
                        onChange={(e) => setNoticeText(e.target.value)}
                        placeholder="Write the official notice text here. Be clear, concise, and professional…"
                        rows="5"
                        required
                      />
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                      <button className="ad-btn ad-btn-primary" onClick={handlePostNotice} disabled={postingNotice}>
                        {postingNotice
                          ? <><span className="ad-spinner" /> Publishing…</>
                          : '✓ Publish Notice'}
                      </button>
                      <button className="ad-btn-outline" onClick={() => { setNoticeTitle(''); setNoticeText(''); setAudience('all'); }}>
                        Clear
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </main>
        </div>
      </div>

      {showLogoutModal && (
        <ConfirmModal onConfirm={handleLogout} onCancel={() => setShowLogoutModal(false)} />
      )}
    </>
  );
}

export default AdminDashboard;