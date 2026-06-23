import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalysis } from '../hooks/useAnalysis';
import { analyzeCombined } from '../utils/api';
import type { Symptoms } from '../types';

const SYMPTOM_FIELDS: { key: keyof Symptoms; label: string; type?: 'toggle' | 'number' }[] = [
  { key: 'persistent_cough', label: 'Persistent Cough (>2 weeks)', type: 'toggle' },
  { key: 'cough_duration_weeks', label: 'Cough Duration (weeks)', type: 'number' },
  { key: 'night_sweats', label: 'Night Sweats', type: 'toggle' },
  { key: 'weight_loss', label: 'Unexplained Weight Loss', type: 'toggle' },
  { key: 'fever', label: 'Low-grade Fever', type: 'toggle' },
  { key: 'fatigue', label: 'Fatigue / Weakness', type: 'toggle' },
  { key: 'chest_pain', label: 'Chest Pain', type: 'toggle' },
  { key: 'hemoptysis', label: 'Coughing Blood (Hemoptysis)', type: 'toggle' },
  { key: 'loss_of_appetite', label: 'Loss of Appetite', type: 'toggle' },
  { key: 'shortness_of_breath', label: 'Shortness of Breath', type: 'toggle' },
  { key: 'tb_contact', label: 'Known TB Contact', type: 'toggle' },
  { key: 'hiv_positive', label: 'HIV Positive', type: 'toggle' },
  { key: 'diabetes', label: 'Diabetes', type: 'toggle' },
];

export default function Analysis() {
  const navigate = useNavigate();
  const {
    xrayImage, setXrayImage,
    audioData, setAudioData,
    symptoms, setSymptoms,
    setResult, setIsLoading,
    activeTab, setActiveTab,
  } = useAnalysis();

  const [dragging, setDragging] = useState(false);
  const [recording, setRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ── X-Ray ────────────────────────────────────────────────────────────────
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    readImage(file);
  };

  const readImage = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => setXrayImage(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) readImage(file);
  }, []);

  // ── Audio ─────────────────────────────────────────────────────────────────
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      mediaRecorderRef.current = mr;
      audioChunksRef.current = [];
      mr.ondataavailable = (e) => audioChunksRef.current.push(e.data);
      mr.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onload = (ev) => setAudioData(ev.target?.result as string);
        reader.readAsDataURL(blob);
        stream.getTracks().forEach(t => t.stop());
      };
      mr.start();
      setRecording(true);
      setRecordingTime(0);
      timerRef.current = setInterval(() => setRecordingTime(t => t + 1), 1000);
    } catch {
      setError('Microphone access denied. Please allow microphone permissions.');
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  // ── Symptoms ──────────────────────────────────────────────────────────────
  const toggleSymptom = (key: keyof Symptoms) => {
    setSymptoms({ ...symptoms, [key]: !symptoms[key] });
  };

  const setNumericSymptom = (key: keyof Symptoms, val: number) => {
    setSymptoms({ ...symptoms, [key]: val });
  };

  // ── Submit ────────────────────────────────────────────────────────────────
  const handleAnalyze = async () => {
    if (!xrayImage && !audioData && !Object.values(symptoms).some(Boolean)) {
      setError('Please provide at least one input: X-ray, audio, or symptoms.');
      return;
    }
    setError('');
    setIsLoading(true);
    try {
      const res = await analyzeCombined({
        image: xrayImage || undefined,
        audio: audioData || undefined,
        symptoms: symptoms as unknown as Record<string, unknown>,
      });
      setResult(res);
      navigate('/results');
    } catch (err) {
      setError(`Analysis failed: ${(err as Error).message}. Make sure the backend is running.`);
    } finally {
      setIsLoading(false);
    }
  };

  const tabs = [
    { label: '🩻 X-Ray', id: 0 },
    { label: '🎙️ Audio', id: 1 },
    { label: '📋 Symptoms', id: 2 },
  ];

  return (
    <div className="section">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div className="badge badge-blue" style={{ marginBottom: 12 }}>
            🔬 AI Screening
          </div>
          <h1 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', marginBottom: 12 }}>
            Multimodal{' '}
            <span className="gradient-text">TB Analysis</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: 560 }}>
            Provide one or more inputs below. The AI will combine all available data for
            the most accurate risk assessment.
          </p>
        </div>

        {/* Steps */}
        <div className="steps" style={{ marginBottom: 36 }}>
          {['Upload Data', 'Run Analysis', 'View Results'].map((s, i) => (
            <div key={s} className="step-item" style={{ flex: i < 2 ? '1' : 'none' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div className={`step-circle ${activeTab !== undefined && i === 0 ? 'active' : ''}`}>
                  {i + 1}
                </div>
                <span className="step-label">{s}</span>
              </div>
              {i < 2 && <div className="step-connector" />}
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="tabs" style={{ marginBottom: 28 }}>
          {tabs.map(t => (
            <button
              key={t.id}
              className={`tab ${activeTab === t.id ? 'active' : ''}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
              {t.id === 0 && xrayImage && <span className="badge badge-green" style={{ padding: '1px 6px', fontSize: '0.7rem' }}>✓</span>}
              {t.id === 1 && audioData && <span className="badge badge-green" style={{ padding: '1px 6px', fontSize: '0.7rem' }}>✓</span>}
            </button>
          ))}
        </div>

        {/* Tab panels */}
        <div className="card" style={{ marginBottom: 24, minHeight: 320 }}>

          {/* X-Ray Tab */}
          {activeTab === 0 && (
            <div>
              <h3 style={{ marginBottom: 6 }}>Chest X-Ray Upload</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 20 }}>
                Upload a JPEG or PNG chest X-ray image for CNN analysis.
              </p>
              {xrayImage ? (
                <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-start' }}>
                  <img
                    src={xrayImage}
                    alt="X-ray preview"
                    style={{
                      maxWidth: 280, maxHeight: 280, borderRadius: 12,
                      border: '2px solid var(--border)', objectFit: 'cover',
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div className="alert alert-success" style={{ marginBottom: 16 }}>
                      ✅ X-ray image loaded successfully
                    </div>
                    <button className="btn btn-secondary btn-sm" onClick={() => setXrayImage(null)}>
                      🗑 Remove Image
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  className={`upload-zone ${dragging ? 'dragging' : ''}`}
                  onDragOver={e => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="upload-zone-icon">🩻</div>
                  <h3>Drop X-Ray Image Here</h3>
                  <p>or click to browse — JPEG, PNG, WEBP accepted</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                  />
                </div>
              )}
            </div>
          )}

          {/* Audio Tab */}
          {activeTab === 1 && (
            <div>
              <h3 style={{ marginBottom: 6 }}>Cough Audio Recording</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 20 }}>
                Record 3–10 seconds of coughing for MFCC audio classification.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, padding: '20px 0' }}>
                {/* Mic visualization */}
                <div
                  style={{
                    width: 100, height: 100, borderRadius: '50%',
                    background: recording
                      ? 'linear-gradient(135deg,#f43f5e,#dc2626)'
                      : 'linear-gradient(135deg,#3b82f6,#06b6d4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '2.5rem',
                    boxShadow: recording
                      ? '0 0 30px rgba(244,63,94,0.5)'
                      : '0 0 30px rgba(59,130,246,0.4)',
                  }}
                  className={recording ? 'recording-indicator' : ''}
                >
                  🎙️
                </div>

                {recording && (
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ color: 'var(--accent-rose)', fontWeight: 600, marginBottom: 4 }}>
                      ● Recording... {recordingTime}s
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      Cough naturally into the microphone
                    </div>
                  </div>
                )}

                {!recording && (
                  <button className="btn btn-primary" onClick={startRecording}>
                    🎙️ Start Recording
                  </button>
                )}
                {recording && (
                  <button className="btn btn-danger" onClick={stopRecording}>
                    ⏹ Stop Recording
                  </button>
                )}

                {audioData && !recording && (
                  <div style={{ width: '100%', maxWidth: 400 }}>
                    <div className="alert alert-success" style={{ marginBottom: 12 }}>
                      ✅ Audio recorded successfully ({recordingTime}s)
                    </div>
                    <audio controls src={audioData} style={{ width: '100%', borderRadius: 8 }} />
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => setAudioData(null)}
                      style={{ marginTop: 10 }}
                    >
                      🗑 Remove Audio
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Symptoms Tab */}
          {activeTab === 2 && (
            <div>
              <h3 style={{ marginBottom: 6 }}>Clinical Symptom Checklist</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 20 }}>
                Toggle each symptom that applies to the patient.
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: 10,
                }}
              >
                {SYMPTOM_FIELDS.map(({ key, label, type }) => {
                  if (type === 'number') {
                    return (
                      <div key={key} className="form-group">
                        <label className="form-label">{label}</label>
                        <input
                          type="number"
                          min={0}
                          max={52}
                          className="form-input"
                          value={symptoms[key] as number}
                          onChange={e => setNumericSymptom(key, +e.target.value)}
                        />
                      </div>
                    );
                  }
                  const on = !!symptoms[key];
                  return (
                    <div
                      key={key}
                      className={`toggle-item ${on ? 'active' : ''}`}
                      onClick={() => toggleSymptom(key)}
                    >
                      <span className="toggle-label">{label}</span>
                      <div className={`toggle-switch ${on ? 'on' : ''}`} />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="alert alert-danger" style={{ marginBottom: 16 }}>
            ⚠️ {error}
          </div>
        )}

        {/* Summary + Analyze */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {xrayImage && <span className="badge badge-blue">🩻 X-Ray Ready</span>}
            {audioData && <span className="badge badge-cyan">🎙️ Audio Ready</span>}
            {Object.values(symptoms).some(Boolean) && (
              <span className="badge badge-green">📋 Symptoms Entered</span>
            )}
            {!xrayImage && !audioData && !Object.values(symptoms).some(Boolean) && (
              <span className="badge badge-amber">⚠ No inputs yet</span>
            )}
          </div>
          <button
            className="btn btn-success"
            onClick={handleAnalyze}
            disabled={!xrayImage && !audioData && !Object.values(symptoms).some(Boolean)}
          >
            🧠 Run AI Analysis →
          </button>
        </div>
      </div>
    </div>
  );
}
