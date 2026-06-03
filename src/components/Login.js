import React, { useState } from 'react';
// 1. Added Link to the imports here:
import { useNavigate, Link } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { setUser } from './userActions';
import 'react-toastify/dist/ReactToastify.css';
import { Spinner } from 'react-bootstrap';

// ─── Inline styles ───────────────────────────────────────
const S = {
    page: {
        minHeight: '100vh',
        background: '#0a0f1e',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
        padding: '24px',
        position: 'relative',
        overflow: 'hidden',
    },
    bgGrid: {
        position: 'fixed',
        inset: 0,
        backgroundImage:
            'linear-gradient(rgba(30,100,220,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(30,100,220,0.07) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
        pointerEvents: 'none',
    },
    bgGlow1: {
        position: 'fixed',
        top: '-160px',
        left: '-160px',
        width: '520px',
        height: '520px',
        background: 'radial-gradient(circle, rgba(30,100,220,0.18) 0%, transparent 70%)',
        pointerEvents: 'none',
    },
    bgGlow2: {
        position: 'fixed',
        bottom: '-120px',
        right: '-80px',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
    },
    shell: {
        display: 'flex',
        maxWidth: '1240px',
        width: '100%',
        gap: '32px',
        position: 'relative',
        zIndex: 1,
        alignItems: 'flex-start',
    },
    left: {
        flex: '1.15',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    },
    brandCard: {
        background: 'linear-gradient(135deg, #0d1f4e 0%, #0f2b5a 60%, #133a7a 100%)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '20px',
        padding: '40px 44px',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
    },
    brandAccent: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: 'linear-gradient(90deg, #1e64dc, #10b981)',
    },
    brandLogoRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '18px',
        marginBottom: '22px',
    },
    logoCircle: {
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.1)',
        border: '2px solid rgba(255,255,255,0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '28px',
        flexShrink: 0,
    },
    brandName: {
        fontSize: '1.55rem',
        fontWeight: '700',
        lineHeight: 1.2,
        letterSpacing: '-0.02em',
    },
    brandSub: {
        fontSize: '0.85rem',
        opacity: 0.65,
        marginTop: '3px',
        fontWeight: '400',
    },
    divider: {
        height: '1px',
        background: 'rgba(255,255,255,0.1)',
        margin: '20px 0',
    },
    tagline: {
        fontSize: '1.05rem',
        opacity: 0.8,
        lineHeight: 1.6,
        fontStyle: 'italic',
    },
    overviewCard: {
        background: 'rgba(13,31,78,0.7)',
        border: '1px solid rgba(30,100,220,0.2)',
        borderRadius: '20px',
        padding: '28px 32px',
        backdropFilter: 'blur(12px)',
    },
    overviewTitle: {
        fontSize: '0.7rem',
        fontWeight: '700',
        letterSpacing: '0.12em',
        color: '#64b5f6',
        textTransform: 'uppercase',
        marginBottom: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    featureList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
    },
    featureItem: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
        padding: '12px 14px',
        background: 'rgba(255,255,255,0.04)',
        borderRadius: '10px',
        border: '1px solid rgba(255,255,255,0.06)',
    },
    featureIcon: {
        fontSize: '18px',
        flexShrink: 0,
        marginTop: '1px',
    },
    featureText: {
        fontSize: '0.82rem',
        color: 'rgba(255,255,255,0.78)',
        lineHeight: 1.5,
    },
    featureLabel: {
        fontWeight: '600',
        color: '#e2e8f0',
        display: 'block',
        marginBottom: '2px',
        fontSize: '0.84rem',
    },
    flowRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        flexWrap: 'wrap',
        marginTop: '6px',
    },
    flowBadge: {
        padding: '4px 10px',
        borderRadius: '999px',
        fontSize: '0.72rem',
        fontWeight: '600',
        border: '1px solid',
    },
    arrow: {
        color: 'rgba(255,255,255,0.3)',
        fontSize: '12px',
    },
    right: {
        flex: '1',
        minWidth: '400px',
        maxWidth: '480px',
    },
    loginCard: {
        background: '#ffffff',
        borderRadius: '20px',
        padding: '44px 40px',
        boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
        position: 'relative',
        overflow: 'hidden',
    },
    loginTopBar: {
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '4px',
        background: 'linear-gradient(90deg, #0f2b5a, #1e64dc, #10b981)',
    },
    loginHeader: {
        textAlign: 'center',
        marginBottom: '32px',
    },
    loginTitle: {
        fontSize: '1.75rem',
        fontWeight: '700',
        color: '#0a0f1e',
        letterSpacing: '-0.03em',
    },
    loginSub: {
        fontSize: '0.88rem',
        color: '#6b7280',
        marginTop: '6px',
    },
    label: {
        display: 'block',
        marginBottom: '7px',
        fontWeight: '600',
        fontSize: '0.85rem',
        color: '#374151',
    },
    inputWrap: {
        marginBottom: '20px',
    },
    input: {
        width: '100%',
        padding: '13px 16px',
        border: '2px solid #e5e7eb',
        borderRadius: '10px',
        fontSize: '0.97rem',
        outline: 'none',
        transition: 'border 0.2s, box-shadow 0.2s',
        boxSizing: 'border-box',
        color: '#111',
        background: '#fafafa',
    },
    pwWrapper: { position: 'relative' },
    pwToggle: {
        position: 'absolute',
        right: '14px',
        top: '50%',
        transform: 'translateY(-50%)',
        background: 'none',
        border: 'none',
        fontSize: '1.2rem',
        cursor: 'pointer',
        color: '#9ca3af',
        lineHeight: 1,
    },
    btnLogin: {
        width: '100%',
        padding: '14px',
        background: 'linear-gradient(135deg, #0f2b5a 0%, #1e64dc 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        fontSize: '1rem',
        fontWeight: '700',
        cursor: 'pointer',
        marginTop: '6px',
        letterSpacing: '0.01em',
        transition: 'opacity 0.2s, transform 0.15s',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
    },
    errorMsg: {
        color: '#dc2626',
        textAlign: 'center',
        marginTop: '12px',
        fontSize: '0.88rem',
        padding: '10px',
        background: '#fef2f2',
        borderRadius: '8px',
        border: '1px solid #fecaca',
    },
    footerLinks: {
        textAlign: 'center',
        marginTop: '20px',
        fontSize: '0.85rem',
        color: '#6b7280',
    },
    forgotLink: {
        color: '#1e64dc',
        textDecoration: 'none',
        fontWeight: '600',
    },
    demoSection: {
        marginTop: '24px',
        padding: '0',
    },
    demoToggle: {
        width: '100%',
        padding: '10px 16px',
        background: '#f1f5f9',
        border: '1.5px dashed #cbd5e1',
        borderRadius: '10px',
        fontSize: '0.83rem',
        fontWeight: '600',
        color: '#475569',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        letterSpacing: '0.02em',
    },
    demoPanel: {
        marginTop: '12px',
        background: '#f8fafc',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        overflow: 'hidden',
    },
    demoPanelHeader: {
        padding: '10px 16px',
        background: '#e2e8f0',
        fontSize: '0.72rem',
        fontWeight: '700',
        color: '#64748b',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
    },
    demoRow: {
        display: 'flex',
        alignItems: 'center',
        padding: '10px 16px',
        borderBottom: '1px solid #e2e8f0',
        gap: '10px',
    },
    demoRoleDot: {
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        flexShrink: 0,
    },
    demoRole: {
        fontSize: '0.78rem',
        fontWeight: '700',
        color: '#374151',
        minWidth: '130px',
    },
    demoCred: {
        fontSize: '0.78rem',
        color: '#6b7280',
        fontFamily: "'Courier New', monospace",
        background: '#f1f5f9',
        padding: '2px 8px',
        borderRadius: '4px',
        letterSpacing: '0.02em',
    },
};

const FEATURES = [
    {
        icon: '🏛️',
        label: 'Admin Registration',
        desc: 'Admin registers Members of Parliament and Election Committee members with full account management.',
    },
    {
        icon: '📋',
        label: 'MP Candidacy Application',
        desc: 'MPs upload their profile photo, documents, and bio to formally apply as a candidate.',
    },
    {
        icon: '🔍',
        label: 'Election Committee Review',
        desc: 'Election Committee interviews MPs, reviews uploaded documents, then accepts or rejects candidacy.',
    },
    {
        icon: '🗳️',
        label: 'Campus-Scoped Voting',
        desc: 'Approved candidates are visible to voters based on their campus — ensuring relevant representation.',
    },
    {
        icon: '📢',
        label: 'Notices & Announcements',
        desc: 'All dashboards display system-wide notices to keep every stakeholder informed.',
    },
];

const DEMO_USERS = [
    { role: 'Admin', color: '#dc2626', cred: 'main58787012 / 12345678' },
    { role: 'Member of Parliament', color: '#7c3aed', cred: 'main21794810  / 12345678' },
    { role: 'Election Committee', color: '#d97706', cred: 'main56778412  / 12345678' },
    { role: 'Voter', color: '#059669', cred: 'voterquiha01 / 12345678' },
];

const FLOW = [
    { label: 'Admin', color: '#1e64dc', bg: 'rgba(30,100,220,0.12)' },
    { label: 'MP Registers', color: '#7c3aed', bg: 'rgba(124,58,237,0.12)' },
    { label: 'EC Reviews', color: '#d97706', bg: 'rgba(217,119,6,0.12)' },
    { label: 'Voter Votes', color: '#059669', bg: 'rgba(5,150,105,0.12)' },
];

function Login() {
    const [studentId, setStudentId] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showDemo, setShowDemo] = useState(false);
    const [focusField, setFocusField] = useState(null);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const saveUserDataToLocalStorage = (studentId, role, token) => {
        localStorage.setItem('jwtToken', token);
        localStorage.setItem('studentId', studentId);
        localStorage.setItem('role', role);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError(null);
        setLoading(true);

        if (!studentId || !password) {
            setError('Both student ID and password are required.');
            toast.error('Both student ID and password are required.');
            setLoading(false);
            return;
        }

        const loginData = { studentId, password };

        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/api/login/checking`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(loginData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Incorrect username or password');
            }

            const data = await response.json();
            const { role, token } = data;

            saveUserDataToLocalStorage(studentId, role, token);
            dispatch(setUser({ studentId, role, token }));

            let location = '/';

            if (role === 'ROLE_MEMBEROFPARLIAMENT') {
                const res = await fetch(
                    `${process.env.REACT_APP_API_URL}/admin/accounts/check-password-changed?studentId=${studentId}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                const isPasswordChanged = await res.json();
                location = isPasswordChanged ? '/member-of-parliament' : '/change-password';
            } else {
                const roleRoutes = {
                    ROLE_ADMIN: '/admin',
                    ROLE_VOTER: '/voterDashboard',
                    ROLE_ELECTIONCOMMITTEE: '/election_committee',
                    ROLE_CANDIDATE: '/candidateDashboard',
                };
                location = roleRoutes[role] || '/';
            }

            navigate(location);
        } catch (err) {
            setError(err.message);
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = (field) => ({
        ...S.input,
        borderColor: focusField === field ? '#1e64dc' : '#e5e7eb',
        boxShadow: focusField === field ? '0 0 0 4px rgba(30,100,220,0.1)' : 'none',
    });

    return (
        <div style={S.page}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0a0f1e; }
        .btn-login-hover:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
        .btn-login-hover:active:not(:disabled) { transform: translateY(0); }
        .demo-toggle-hover:hover { background: #e2e8f0 !important; }
      `}</style>

            <div style={S.bgGrid} />
            <div style={S.bgGlow1} />
            <div style={S.bgGlow2} />

            <ToastContainer position="top-right" autoClose={4000} />

            <div style={S.shell}>
                {/* ── LEFT PANEL ── */}
                <div style={S.left}>
                    <div style={S.brandCard}>
                        <div style={S.brandAccent} />
                        <div style={S.brandLogoRow}>
                            <div style={S.logoCircle}>🎓</div>
                            <div>
                                <div style={S.brandName}>Mekelle University</div>
                                <div style={S.brandSub}>Student Union Online Election System</div>
                            </div>
                        </div>
                        <div style={S.divider} />
                        <p style={S.tagline}>"Empowering transparent, democratic student governance — one vote at a time."</p>

                        <div style={{ ...S.flowRow, marginTop: '20px' }}>
                            {FLOW.map((f, i) => (
                                <React.Fragment key={f.label}>
                                    <span style={{
                                        ...S.flowBadge,
                                        color: f.color,
                                        borderColor: f.color,
                                        background: f.bg,
                                    }}>{f.label}</span>
                                    {i < FLOW.length - 1 && <span style={S.arrow}>→</span>}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>

                    <div style={S.overviewCard}>
                        <div style={S.overviewTitle}>
                            <span>⚡</span> System Features
                        </div>
                        <div style={S.featureList}>
                            {FEATURES.map((f) => (
                                <div key={f.label} style={S.featureItem}>
                                    <span style={S.featureIcon}>{f.icon}</span>
                                    <div style={S.featureText}>
                                        <span style={S.featureLabel}>{f.label}</span>
                                        {f.desc}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── RIGHT PANEL ── */}
                <div style={S.right}>
                    <div style={S.loginCard}>
                        <div style={S.loginTopBar} />

                        <div style={S.loginHeader}>
                            <div style={{ fontSize: '2.2rem', marginBottom: '8px' }}>🗳️</div>
                            <h2 style={S.loginTitle}>Welcome Back</h2>
                            <p style={S.loginSub}>Sign in to your account to continue</p>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div style={S.inputWrap}>
                                <label style={S.label}>Student ID / Username</label>
                                <input
                                    type="text"
                                    value={studentId}
                                    onChange={(e) => setStudentId(e.target.value)}
                                    placeholder="e.g. main58787012"
                                    required
                                    style={inputStyle('id')}
                                    onFocus={() => setFocusField('id')}
                                    onBlur={() => setFocusField(null)}
                                />
                            </div>

                            <div style={S.inputWrap}>
                                <label style={S.label}>Password</label>
                                <div style={S.pwWrapper}>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter your password"
                                        required
                                        style={{ ...inputStyle('pw'), paddingRight: '46px' }}
                                        onFocus={() => setFocusField('pw')}
                                        onBlur={() => setFocusField(null)}
                                    />
                                    <button
                                        type="button"
                                        style={S.pwToggle}
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? '🙈' : '👁️'}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="btn-login-hover"
                                style={{ ...S.btnLogin, opacity: loading ? 0.7 : 1 }}
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <Spinner animation="border" size="sm" />
                                        Signing in…
                                    </>
                                ) : (
                                    <>
                                        <span>Sign In</span>
                                        <span style={{ fontSize: '1rem' }}>→</span>
                                    </>
                                )}
                            </button>

                            {error && <div style={S.errorMsg}>⚠️ {error}</div>}
                        </form>

                        {/* ── FIXED LINK ELEMENTS HERE ── */}
                        <div style={S.footerLinks}>
                            <Link to="/register" style={S.forgotLink}>Forgot Password?</Link>
                            <p style={{ marginTop: '8px', fontSize: '0.83rem' }}>
                                Don't have an account?{' '}
                                <Link to="/register" style={S.forgotLink}>Register here</Link>
                            </p>
                        </div>

                        {/* ── DEMO CREDENTIALS ── */}
                        <div style={S.demoSection}>
                            <button
                                className="demo-toggle-hover"
                                style={S.demoToggle}
                                onClick={() => setShowDemo(!showDemo)}
                            >
                                <span>🔑</span>
                                {showDemo ? 'Hide' : 'View'} Sample Credentials
                                <span style={{ marginLeft: 'auto', fontSize: '10px', opacity: 0.6 }}>
                                    {showDemo ? '▲' : '▼'}
                                </span>
                            </button>

                            {showDemo && (
                                <div style={S.demoPanel}>
                                    <div style={S.demoPanelHeader}>
                                        README — Demo / Testing Accounts
                                    </div>
                                    {DEMO_USERS.map((u, i) => (
                                        <div
                                            key={u.role}
                                            style={{
                                                ...S.demoRow,
                                                borderBottom: i < DEMO_USERS.length - 1 ? '1px solid #e2e8f0' : 'none',
                                            }}
                                        >
                                            <div style={{ ...S.demoRoleDot, background: u.color }} />
                                            <span style={S.demoRole}>{u.role}</span>
                                            <span style={S.demoCred}>{u.cred}</span>
                                        </div>
                                    ))}
                                    <div style={{
                                        padding: '8px 16px',
                                        fontSize: '0.72rem',
                                        color: '#94a3b8',
                                        background: '#f1f5f9',
                                        borderTop: '1px solid #e2e8f0',
                                    }}>
                                        ℹ️ Type credentials manually — these are for demo/testing purposes only.
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
