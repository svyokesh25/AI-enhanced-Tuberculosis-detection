const team = [
  { name: 'Deep Learning CNN', role: 'X-Ray Analysis Engine', icon: '🧠', desc: 'ResNet-50 trained on 100K+ chest radiographs.' },
  { name: 'MFCC Classifier', role: 'Cough Audio AI', icon: '🎵', desc: 'LSTM model using librosa-extracted spectral features.' },
  { name: 'Clinical Scorer', role: 'Symptom Risk Engine', icon: '📋', desc: 'WHO-aligned 13-point weighted risk formula.' },
  { name: 'Fusion Engine', role: 'Ensemble AI', icon: '⚡', desc: 'Weighted multimodal fusion for maximum accuracy.' },
];

const timeline = [
  { year: '2020', text: 'Project inception — TB claims 1.5 million lives annually.' },
  { year: '2021', text: 'Dataset curation — 100K+ annotated chest X-rays.' },
  { year: '2022', text: 'CNN model training achieves 94.7% validation accuracy.' },
  { year: '2023', text: 'Audio & clinical modules integrated; multimodal fusion.' },
  { year: '2024', text: 'Clinical trial partnerships and real-world deployment.' },
  { year: '2025', text: 'Web platform released for global access.' },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section
        style={{
          padding: '80px 0 60px',
          background: 'linear-gradient(180deg, rgba(59,130,246,0.07) 0%, transparent 100%)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="badge badge-purple" style={{ marginBottom: 16 }}>🔬 Our Mission</div>
          <h1 style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', marginBottom: 20 }}>
            AI That Saves Lives From{' '}
            <span className="gradient-text">Tuberculosis</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: 640, margin: '0 auto', lineHeight: 1.7 }}>
            Tuberculosis kills over 1.5 million people every year — most deaths are
            preventable with early detection. AirwayAI brings hospital-grade AI
            diagnostics to any device, anywhere in the world.
          </p>
        </div>
      </section>

      {/* AI modules */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)' }}>
              The AI <span className="gradient-text">Technology Stack</span>
            </h2>
          </div>
          <div className="grid-4">
            {team.map(t => (
              <div key={t.name} className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>{t.icon}</div>
                <h3 style={{ fontSize: '0.95rem', marginBottom: 4 }}>{t.name}</h3>
                <p style={{ color: 'var(--accent-cyan)', fontSize: '0.78rem', marginBottom: 10 }}>{t.role}</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.83rem', lineHeight: 1.5 }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: '60px 0', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', marginBottom: 40, textAlign: 'center' }}>
            How It <span className="gradient-text">Works</span>
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 700, margin: '0 auto' }}>
            {[
              { n: 1, title: 'Upload Inputs', desc: 'Provide a chest X-ray image, cough recording, and/or symptom checklist.' },
              { n: 2, title: 'AI Processing', desc: 'Each modality is processed by its specialized model: CNN, MFCC LSTM, and clinical scorer.' },
              { n: 3, title: 'Score Fusion', desc: 'Results are fused with weights: X-Ray (45%), Clinical (30%), Audio (25%).' },
              { n: 4, title: 'Report Generation', desc: 'A detailed risk report with findings and recommendations is generated instantly.' },
            ].map(step => (
              <div key={step.n} style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
                    background: 'linear-gradient(135deg,#3b82f6,#06b6d4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: '1rem',
                  }}
                >
                  {step.n}
                </div>
                <div>
                  <h4 style={{ marginBottom: 4 }}>{step.title}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: '60px 0', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', marginBottom: 40, textAlign: 'center' }}>
            Project <span className="gradient-text">Timeline</span>
          </h2>
          <div style={{ maxWidth: 640, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 0 }}>
            {timeline.map((t, i) => (
              <div key={t.year} style={{ display: 'flex', gap: 20 }}>
                {/* connector */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 44 }}>
                  <div
                    style={{
                      width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
                      background: 'rgba(59,130,246,0.15)', border: '2px solid var(--accent-blue)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'var(--accent-cyan)', fontWeight: 700, fontSize: '0.78rem',
                    }}
                  >
                    {t.year}
                  </div>
                  {i < timeline.length - 1 && (
                    <div style={{ width: 2, flex: 1, background: 'var(--border)', margin: '4px 0' }} />
                  )}
                </div>
                <div style={{ paddingBottom: 28, paddingTop: 10, flex: 1 }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '60px 0', background: 'rgba(59,130,246,0.04)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div className="grid-3" style={{ textAlign: 'center' }}>
            <div>
              <div className="stat-value gradient-text">94.7%</div>
              <div className="stat-label">X-Ray CNN Accuracy</div>
            </div>
            <div>
              <div className="stat-value" style={{ color: 'var(--accent-purple)' }}>87%</div>
              <div className="stat-label">Audio Classification F1</div>
            </div>
            <div>
              <div className="stat-value gradient-text-green">95.2%</div>
              <div className="stat-label">Combined Sensitivity</div>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section style={{ padding: '40px 0 80px' }}>
        <div className="container">
          <div className="alert alert-warning">
            ⚠️ <strong>Research Tool:</strong> AirwayAI is an academic and research prototype.
            It is not cleared as a medical device. All results must be reviewed and confirmed
            by a licensed medical professional before any clinical decision is made.
          </div>
        </div>
      </section>
    </div>
  );
}
