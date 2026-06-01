import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Spinner } from 'react-bootstrap';

// ─── Inline styles (Matches Login page theme perfectly) ───────────────────────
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
    card: {
        background: '#ffffff',
        borderRadius: '20px',
        padding: '44px 40px',
        boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        maxWidth: '460px',
        zIndex: 1,
    },
    topBar: {
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '4px',
        background: 'linear-gradient(90deg, #0f2b5a, #1e64dc, #10b981)',
    },
    header: {
        textAlign: 'center',
        marginBottom: '32px',
    },
    title: {
        fontSize: '1.75rem',
        fontWeight: '700',
        color: '#0a0f1e',
        letterSpacing: '-0.03em',
    },
    sub: {
        fontSize: '0.88rem',
        color: '#6b7280',
        marginTop: '6px',
        lineHeight: 1.4,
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
    btnSubmit: {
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
    footerLinks: {
        textAlign: 'center',
        marginTop: '24px',
        fontSize: '0.85rem',
        color: '#6b7280',
    },
    backLink: {
        color: '#1e64dc',
        textDecoration: 'none',
        fontWeight: '600',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
    },
};

const Confirmation = () => {
    const [studentId, setStudentId] = useState('');
    const [email, setEmail] = useState('');
    const [confirmationCode, setConfirmationCode] = useState('');
    const [isConfirmationVisible, setIsConfirmationVisible] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [loading, setLoading] = useState(false);
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [focusField, setFocusField] = useState(null);

    const navigate = useNavigate();

    const handleInitialSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const credentials = { 
            studentId, 
            email,
            fullName: '',   
            role: '',       
            password: ''    
        };

        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/api/login/check-credentials`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(credentials)
            });

            if (response.ok) {
                setIsConfirmationVisible(true);
                toast.success('Credentials validated! Code sent to your email.');
            } else {
                const errorMessage = await response.text();
                toast.error(errorMessage || 'Failed to validate credentials');
            }
        } catch (err) {
            console.error(err);
            toast.error('Error validating credentials');
        } finally {
            setLoading(false);
        }
    };

    const handleConfirmationSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const confirmationData = { email, confirmationCode, studentId };

        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/api/login/verify`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(confirmationData)
            });

            if (response.ok) {
                toast.success('Account successfully verified!');
                setIsPasswordVisible(true);
            } else {
                const errorMessage = await response.text();
                toast.error(errorMessage || 'Error verifying account');
            }
        } catch (err) {
            console.error(err);
            toast.error('Error verifying confirmation code');
        } finally {
            setLoading(false);
        }
    };

    const handleAccountCreation = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (password !== confirmPassword) {
            toast.error('Passwords do not match.');
            setLoading(false);
            return;
        }

        const accountData = { 
            studentId, 
            email, 
            password, 
            role: 'VOTER' 
        }; 

        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/admin/accounts/create`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(accountData)
            });

            if (response.ok) {
                toast.success('Account created successfully! Redirecting to sign in...');
                setTimeout(() => {
                    navigate('/login');
                }, 2500);
            } else {
                const errorMessage = await response.text();
                toast.error(errorMessage || 'Error creating account');
            }
        } catch (err) {
            console.error(err);
            toast.error('Error creating account');
        } finally {
            setLoading(false);
        }
    };

    const getInputStyle = (field) => ({
        ...S.input,
        borderColor: focusField === field ? '#1e64dc' : '#e5e7eb',
        boxShadow: focusField === field ? '0 0 0 4px rgba(30,100,220,0.1)' : 'none',
    });

    return (
        <div style={S.page}>
            {/* Global style overrides for interactions */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
                * { box-sizing: border-box; margin: 0; padding: 0; }
                .btn-submit-hover:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
                .btn-submit-hover:active:not(:disabled) { transform: translateY(0); }
            `}</style>

            <div style={S.bgGrid} />
            <div style={S.bgGlow1} />
            <div style={S.bgGlow2} />

            <ToastContainer position="top-right" autoClose={4000} />

            <div style={S.card}>
                <div style={S.topBar} />

                {/* STEP 1: Verify Credentials */}
                {!isConfirmationVisible && (
                    <form onSubmit={handleInitialSubmit}>
                        <div style={S.header}>
                            <div style={{ fontSize: '2.2rem', marginBottom: '8px' }}>🛡️</div>
                            <h2 style={S.title}>Verify Account</h2>
                            <p style={S.sub}>Enter your Student ID and university email to check eligibility</p>
                        </div>

                        <div style={S.inputWrap}>
                            <label style={S.label}>Student ID</label>
                            <input
                                type="text"
                                value={studentId}
                                onChange={(e) => setStudentId(e.target.value)}
                                placeholder="e.g. main58787012"
                                required
                                style={getInputStyle('studentId')}
                                onFocus={() => setFocusField('studentId')}
                                onBlur={() => setFocusField(null)}
                            />
                        </div>

                        <div style={S.inputWrap}>
                            <label style={S.label}>Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@mu.edu.et"
                                required
                                style={getInputStyle('email')}
                                onFocus={() => setFocusField('email')}
                                onBlur={() => setFocusField(null)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn-submit-hover"
                            style={{ ...S.btnSubmit, opacity: loading ? 0.7 : 1 }}
                            disabled={loading}
                        >
                            {loading ? <><Spinner animation="border" size="sm" /> Validating...</> : 'Validate Credentials →'}
                        </button>
                    </form>
                )}

                {/* STEP 2: Verify OTP Code */}
                {isConfirmationVisible && !isPasswordVisible && (
                    <form onSubmit={handleConfirmationSubmit}>
                        <div style={S.header}>
                            <div style={{ fontSize: '2.2rem', marginBottom: '8px' }}>✉️</div>
                            <h2 style={S.title}>Verification Code</h2>
                            <p style={S.sub}>Please check your inbox and enter the code sent to <b>{email}</b></p>
                        </div>

                        <div style={S.inputWrap}>
                            <label style={S.label}>Confirmation Code</label>
                            <input
                                type="text"
                                value={confirmationCode}
                                onChange={(e) => setConfirmationCode(e.target.value)}
                                placeholder="Enter 6-digit code"
                                required
                                style={getInputStyle('code')}
                                onFocus={() => setFocusField('code')}
                                onBlur={() => setFocusField(null)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn-submit-hover"
                            style={{ ...S.btnSubmit, opacity: loading ? 0.7 : 1 }}
                            disabled={loading}
                        >
                            {loading ? <><Spinner animation="border" size="sm" /> Verifying...</> : 'Verify Code ✓'}
                        </button>
                    </form>
                )}

                {/* STEP 3: Setup Password */}
                {isPasswordVisible && (
                    <form onSubmit={handleAccountCreation}>
                        <div style={S.header}>
                            <div style={{ fontSize: '2.2rem', marginBottom: '8px' }}>🔐</div>
                            <h2 style={S.title}>Create Password</h2>
                            <p style={S.sub}>Setup a secure password to complete your voter registration</p>
                        </div>

                        <div style={S.inputWrap}>
                            <label style={S.label}>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Minimum 8 characters"
                                required
                                style={getInputStyle('password')}
                                onFocus={() => setFocusField('password')}
                                onBlur={() => setFocusField(null)}
                            />
                        </div>

                        <div style={S.inputWrap}>
                            <label style={S.label}>Confirm Password</label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Repeat your password"
                                required
                                style={getInputStyle('confirmPassword')}
                                onFocus={() => setFocusField('confirmPassword')}
                                onBlur={() => setFocusField(null)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn-submit-hover"
                            style={{ ...S.btnSubmit, opacity: loading ? 0.7 : 1 }}
                            disabled={loading}
                        >
                            {loading ? <><Spinner animation="border" size="sm" /> Finalizing...</> : 'Complete Registration 🎓'}
                        </button>
                    </form>
                )}

                {/* Bottom Redirection Link (Accessible on all steps) */}
                <div style={S.footerLinks}>
                    <p>
                        Already registered?{' '}
                        <Link to="/login" style={S.backLink}>
                            <span>←</span> Sign In here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Confirmation;