import { useNavigate } from 'react-router-dom';

const stats = [
  { value: '95%', label: 'Detection Accuracy', color: 'var(--accent-cyan)' },
  { value: '3', label: 'AI Modalities', color: 'var(--accent-purple)' },
  { value: '<2s', label: 'Analysis Time', color: 'var(--accent-emerald)' },
  { value: '10M+', label: 'Lives Impacted', color: 'var(--accent-amber)' },
];

const features = [
  {
    icon: '🩻',
    title: 'X-Ray CNN Analysis',
    desc: 'Deep learning model trained on 100K+ chest X-rays detects infiltrates, cavities, and consolidation patterns.',
    badge: 'badge-blue',
    badgeText: 'ResNet-50',
  },
  {
    icon: '🎙️',
    title: 'Cough Audio AI',
    desc: 'MFCC feature extraction and audio classification identifies TB-characteristic cough acoustics in seconds.',
    badge: 'badge-cyan',
    badgeText: 'LSTM Model',
  },
  {
    icon: '📋',
    title: 'Clinical Symptom Scoring',
    desc: 'Weighted risk engine processes 13 clinical indicators including exposure history and comorbidities.',
    badge: 'badge-green',
    badgeText: 'WHO Guidelines',
  },
  {
    icon: '🧠',
    title: 'Multimodal Fusion',
    desc: 'Intelligent fusion layer combines all modality scores for a single, reliable TB risk assessment.',
    badge: 'badge-purple',
    badgeText: 'Ensemble AI',
  },
  {
    icon: '📊',
    title: 'Detailed Reports',
    desc: 'Comprehensive PDF reports with probability scores, findings, and evidence-based recommendations.',
    badge: 'badge-amber',
    badgeText: 'Export PDF',
  },
  {
    icon: '🔒',
    title: 'Privacy First',
    desc: 'All analysis runs locally. No patient data is stored or transmitted to external servers.',
    badge: 'badge-rose',
    badgeText: 'HIPAA Ready',
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-content" style={{ width: '100%' }}>
          <div style={{ maxWidth: 700 }}>
            <div className="badge badge-blue fade-in" style={{ marginBottom: 20 }}>
              <span>🔬</span> AI-Powered Early Detection System
            </div>
            <h1
              className="fade-in-delay-1"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', marginBottom: 20 }}
            >
              Multimodal{' '}
              <span className="gradient-text">Tuberculosis</span>
              <br />
              Detection with AI
            </h1>
            <p
              className="fade-in-delay-2"
              style={{
                fontSize: '1.15rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                marginBottom: 36,
                maxWidth: 580,
              }}
            >
              Combine chest X-ray imaging, cough audio analysis, and clinical symptoms
              into a single AI-powered screening — delivering hospital-grade accuracy
              in under 2 seconds.
            </p>
            <div className="fade-in-delay-3" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-lg" onClick={() => navigate('/analysis')}>
                🚀 Start Screening
              </button>
              <button className="btn btn-secondary btn-lg" onClick={() => navigate('/about')}>
                Learn More
              </button>
            </div>
          </div>

          {/* Floating visual */}
          <div
            className="float"
            style={{
              position: 'absolute', right: '5%', top: '50%',
              transform: 'translateY(-50%)',
              display: 'none',
            }}
          />
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '48px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="grid-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`fade-in-delay-${(i % 3) + 1}`}
                style={{ textAlign: 'center', padding: '20px 0' }}
              >
                <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="badge badge-cyan" style={{ marginBottom: 16 }}>⚡ Core Technology</div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', marginBottom: 16 }}>
              Three Modalities,{' '}
              <span className="gradient-text">One Diagnosis</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: 560, margin: '0 auto' }}>
              Our ensemble AI combines the best of imaging, acoustics, and clinical
              data science to achieve superior detection accuracy.
            </p>
          </div>

          <div className="grid-3">
            {features.map((f) => (
              <div key={f.title} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ fontSize: '2rem' }}>{f.icon}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{f.title}</h3>
                  <span className={`badge ${f.badge}`} style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                    {f.badgeText}
                  </span>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div
            className="card card-glow"
            style={{
              textAlign: 'center', padding: '60px 40px',
              background: 'linear-gradient(135deg, rgba(59,130,246,0.12), rgba(139,92,246,0.08))',
            }}
          >
            <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.4rem)', marginBottom: 16 }}>
              Ready to{' '}
              <span className="gradient-text">Screen a Patient?</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 32, fontSize: '1rem' }}>
              Upload a chest X-ray, record a cough, and fill in symptoms — get results in seconds.
            </p>
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/analysis')}>
              Begin AI Analysis →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
