import React, { useState } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const S = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');

  .crf-wrap {
    font-family: 'DM Sans', sans-serif;
    background: #f5f0e8;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px 20px;
  }

  .crf-card {
    width: 100%;
    max-width: 640px;
    background: #ffffff;
    border-radius: 16px;
    box-shadow: 0 20px 60px rgba(15,30,60,0.12);
    overflow: hidden;
    border: 1px solid rgba(201,168,76,0.2);
  }

  .crf-card-header {
    background: #0f1e3c;
    padding: 28px 32px 24px;
    border-bottom: 2px solid #c9a84c;
    position: relative;
    overflow: hidden;
  }
  .crf-card-header::after {
    content: '';
    position: absolute;
    top: -40px; right: -40px;
    width: 120px; height: 120px;
    background: rgba(201,168,76,0.07);
    border-radius: 50%;
  }

  .crf-card-header-badge {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #c9a84c;
    margin-bottom: 6px;
  }

  .crf-card-header h2 {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    font-weight: 700;
    color: #ffffff;
    margin: 0 0 6px;
  }

  .crf-card-header p {
    font-size: 13px;
    color: rgba(255,255,255,0.6);
    margin: 0;
    line-height: 1.5;
  }

  .crf-body { padding: 28px 32px 32px; }

  /* status toggle */
  .crf-status-toggle {
    display: flex;
    background: #f5f0e8;
    border-radius: 10px;
    padding: 4px;
    margin-bottom: 24px;
    gap: 4px;
    border: 1px solid rgba(201,168,76,0.2);
  }
  .crf-toggle-btn {
    flex: 1;
    padding: 9px;
    border: none;
    background: transparent;
    border-radius: 7px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    color: #6b7280;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .crf-toggle-btn.active {
    background: #0f1e3c;
    color: #ffffff;
    box-shadow: 0 2px 8px rgba(15,30,60,0.2);
  }

  /* section label */
  .crf-section-label {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #9ca3af;
    margin-bottom: 14px;
    margin-top: 6px;
    padding-bottom: 8px;
    border-bottom: 1px solid #f0ebe0;
  }

  /* grid */
  .crf-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }
  @media (max-width: 500px) { .crf-row { grid-template-columns: 1fr; } }

  .crf-field { margin-bottom: 16px; }

  .crf-label {
    display: block;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #4b5563;
    margin-bottom: 6px;
  }
  .crf-required { color: #c9a84c; margin-left: 2px; }

  .crf-input, .crf-select, .crf-textarea {
    width: 100%;
    padding: 11px 14px;
    border: 1.5px solid #e5ddd0;
    border-radius: 9px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: #111827;
    background: #faf8f4;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
    box-sizing: border-box;
  }
  .crf-input::placeholder, .crf-textarea::placeholder { color: #bbb5a8; }
  .crf-input:focus, .crf-select:focus, .crf-textarea:focus {
    border-color: #c9a84c;
    background: #ffffff;
    box-shadow: 0 0 0 3px rgba(201,168,76,0.1);
  }
  .crf-select {
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23c9a84c' stroke-width='1.5' fill='none'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 14px center;
    background-color: #faf8f4;
    padding-right: 36px;
    cursor: pointer;
  }
  .crf-textarea { min-height: 120px; resize: vertical; line-height: 1.6; }

  /* conditional fields slide-in */
  .crf-conditional {
    animation: crf-slide-in 0.25s ease;
    overflow: hidden;
  }
  @keyframes crf-slide-in {
    from { opacity: 0; transform: translateY(-8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* submit */
  .crf-submit {
    width: 100%;
    padding: 14px;
    background: linear-gradient(135deg, #0f1e3c, #1e3060);
    color: #ffffff;
    border: none;
    border-radius: 10px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    letter-spacing: 0.03em;
    margin-top: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    box-shadow: 0 4px 14px rgba(15,30,60,0.25);
  }
  .crf-submit:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(15,30,60,0.35);
    background: linear-gradient(135deg, #162447, #243d78);
  }
  .crf-submit:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }

  .crf-spinner {
    width: 16px; height: 16px;
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: #fff;
    border-radius: 50%;
    animation: crf-spin 0.7s linear infinite;
    flex-shrink: 0;
  }
  @keyframes crf-spin { to { transform: rotate(360deg); } }

  .crf-footer-note {
    text-align: center;
    font-size: 12px;
    color: #9ca3af;
    margin-top: 14px;
    line-height: 1.5;
  }
`;

export default function CommitteeRegistrationForm() {
    const [status, setStatus] = useState('graduated');

    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        phoneNumber: '',
        email: '',
        yearOfStudy: '',
        studentId: '',
        committeeDescription: ''
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const isInProgress = status === 'inProgress';

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !form.firstName?.trim() ||
            !form.lastName?.trim() ||
            !form.phoneNumber?.trim() ||
            !form.email?.trim() ||
            !form.committeeDescription?.trim() ||
            (isInProgress && (!form.yearOfStudy?.trim() || !form.studentId?.trim()))
        ) {
            toast.error('Please fill in all required fields.');
            return;
        }

        const formData = new FormData();
        formData.append('firstName', form.firstName);
        formData.append('lastName', form.lastName);
        formData.append('phoneNumber', form.phoneNumber);
        formData.append('email', form.email);
        formData.append('committeeDescription', form.committeeDescription);
        formData.append('status', status);

        if (isInProgress) {
            formData.append('yearOfStudy', form.yearOfStudy);
            formData.append('studentId', form.studentId);
        }

        try {
            setLoading(true);

            await axios.post(
                `${process.env.REACT_APP_API_URL}/electioncom/nominees`,
                formData
            );

            toast.success('Registration submitted successfully!');

            setForm({
                firstName: '',
                lastName: '',
                phoneNumber: '',
                email: '',
                yearOfStudy: '',
                studentId: '',
                committeeDescription: ''
            });
            setStatus('graduated');

        } catch (err) {
            toast.error(err.response?.data || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <style>{S}</style>
            <ToastContainer position="top-right" autoClose={4000} />

            <div className="crf-wrap">
                <div className="crf-card">

                    {/* ── Header ── */}
                    <div className="crf-card-header">
                        <div className="crf-card-header-badge">Student Union Election System</div>
                        <h2>Committee Member Registration</h2>
                        <p>Complete the form below to nominate a candidate for the election oversight committee.</p>
                    </div>

                    {/* ── Body ── */}
                    <form className="crf-body" onSubmit={handleSubmit}>

                        {/* Applicant Status Toggle */}
                        <div className="crf-section-label">Applicant Status</div>
                        <div className="crf-status-toggle">
                            <button
                                type="button"
                                className={`crf-toggle-btn ${status === 'graduated' ? 'active' : ''}`}
                                onClick={() => setStatus('graduated')}
                            >
                                🎓 Graduated
                            </button>
                            <button
                                type="button"
                                className={`crf-toggle-btn ${status === 'inProgress' ? 'active' : ''}`}
                                onClick={() => setStatus('inProgress')}
                            >
                                📚 Currently Enrolled
                            </button>
                        </div>

                        {/* Personal Information */}
                        <div className="crf-section-label">Personal Information</div>
                        <div className="crf-row">
                            <div className="crf-field">
                                <label className="crf-label">First Name <span className="crf-required">*</span></label>
                                <input
                                    className="crf-input"
                                    name="firstName"
                                    value={form.firstName}
                                    onChange={handleChange}
                                    placeholder="e.g. Abebe"
                                />
                            </div>
                            <div className="crf-field">
                                <label className="crf-label">Last Name <span className="crf-required">*</span></label>
                                <input
                                    className="crf-input"
                                    name="lastName"
                                    value={form.lastName}
                                    onChange={handleChange}
                                    placeholder="e.g. Girma"
                                />
                            </div>
                        </div>

                        <div className="crf-row">
                            <div className="crf-field">
                                <label className="crf-label">Phone Number <span className="crf-required">*</span></label>
                                <input
                                    className="crf-input"
                                    name="phoneNumber"
                                    value={form.phoneNumber}
                                    onChange={handleChange}
                                    placeholder="+251 9XX XXX XXX"
                                />
                            </div>
                            <div className="crf-field">
                                <label className="crf-label">Email Address <span className="crf-required">*</span></label>
                                <input
                                    className="crf-input"
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="you@university.edu.et"
                                />
                            </div>
                        </div>

                        {/* Conditional — only for In Progress students */}
                        {isInProgress && (
                            <div className="crf-conditional">
                                <div className="crf-section-label">Academic Details</div>
                                <div className="crf-row">
                                    <div className="crf-field">
                                        <label className="crf-label">Year of Study <span className="crf-required">*</span></label>
                                        <input
                                            className="crf-input"
                                            name="yearOfStudy"
                                            value={form.yearOfStudy}
                                            onChange={handleChange}
                                            placeholder="e.g. 3"
                                        />
                                    </div>
                                    <div className="crf-field">
                                        <label className="crf-label">Student ID <span className="crf-required">*</span></label>
                                        <input
                                            className="crf-input"
                                            name="studentId"
                                            value={form.studentId}
                                            onChange={handleChange}
                                            placeholder="e.g. UGR/12345/14"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Committee Description */}
                        <div className="crf-section-label">Candidacy Statement</div>
                        <div className="crf-field">
                            <label className="crf-label">Committee Role & Motivation <span className="crf-required">*</span></label>
                            <textarea
                                className="crf-textarea"
                                name="committeeDescription"
                                value={form.committeeDescription}
                                onChange={handleChange}
                                placeholder="Describe your intended role on the committee, your relevant experience, and your motivation for serving in this capacity…"
                            />
                        </div>

                        <button className="crf-submit" type="submit" disabled={loading}>
                            {loading ? (
                                <><span className="crf-spinner" /> Processing Application…</>
                            ) : (
                                '✓ Submit Application'
                            )}
                        </button>

                        <div className="crf-footer-note">
                            All submissions are reviewed by the Election Oversight Board. Fields marked <span style={{ color: '#c9a84c' }}>*</span> are required.
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}