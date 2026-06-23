import { useNavigate } from 'react-router-dom';
import { useAnalysis } from '../hooks/useAnalysis';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts';

function RiskGauge({ probability }: { probability: number }) {
  const pct = Math.round(probability * 100);
  const color = pct >= 70 ? '#f43f5e' : pct >= 40 ? '#f59e0b' : '#10b981';
  const r = 70;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ * 0.75; // 270° arc
  const offset = circ * 0.125;

  return (
    <div className="gauge-wrap" style={{ width: 180, height: 180 }}>
      <svg width={180} height={180} style={{ transform: 'rotate(135deg)' }}>
        <circle cx={90} cy={90} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={14}
          strokeDasharray={`${circ * 0.75} ${circ * 0.25}`} strokeDashoffset={-offset}
          strokeLinecap="round"
        />
        <circle cx={90} cy={90} r={r} fill="none" stroke={color} strokeWidth={14}
          strokeDasharray={`${dash} ${circ}`} strokeDashoffset={-offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 1.2s cubic-bezier(0.4,0,0.2,1)' }}
        />
      </svg>
      <div className="gauge-text" style={{ transform: 'none' }}>
        <div className="gauge-pct" style={{ color }}>{pct}%</div>
        <div className="gauge-sub">TB Risk</div>
      </div>
    </div>
  );
}

function ScoreBar({ label, value, color }: { label: string; value: number; color: string }) {
  const pct = Math.round(value * 100);
  return (
    <div className="risk-bar-wrap">
      <div className="risk-bar-label">
        <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{label}</span>
        <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{pct}%</span>
      </div>
      <div className="risk-bar-track">
        <div className="risk-bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

export default function Results() {
  const navigate = useNavigate();
  const { result, isLoading, resetAll, xrayImage } = useAnalysis();

  if (isLoading) {
    return (
      <div className="section" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: 20 }}>
        <div className="spinner" style={{ width: 60, height: 60, borderWidth: 5 }} />
        <h3 style={{ color: 'var(--text-secondary)' }}>Analyzing with AI models…</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          Running CNN, MFCC, and clinical scoring engines
        </p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="section" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: 20 }}>
        <div style={{ fontSize: '4rem' }}>🔍</div>
        <h2>No Results Yet</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Complete an analysis first to see your results here.
        </p>
        <button className="btn btn-primary" onClick={() => navigate('/analysis')}>
          Start Analysis
        </button>
      </div>
    );
  }

  const { xray, audio, clinical, fusion } = result;
  const finalPct = Math.round(fusion.final_probability * 100);
  const riskColor = finalPct >= 70 ? '#f43f5e' : finalPct >= 40 ? '#f59e0b' : '#10b981';
  const riskBadge = finalPct >= 70 ? 'badge-rose' : finalPct >= 40 ? 'badge-amber' : 'badge-green';

  const radarData = [
    { subject: 'X-Ray', score: xray ? Math.round(xray.tb_probability * 100) : 0 },
    { subject: 'Audio', score: audio ? Math.round(audio.tb_probability * 100) : 0 },
    { subject: 'Clinical', score: clinical ? Math.round(clinical.risk_score * 100) : 0 },
    { subject: 'Fusion', score: finalPct },
  ];

  const barData = [
    xray && { name: 'X-Ray CNN', score: Math.round(xray.tb_probability * 100), fill: '#3b82f6' },
    audio && { name: 'Audio AI', score: Math.round(audio.tb_probability * 100), fill: '#06b6d4' },
    clinical && { name: 'Clinical', score: Math.round(clinical.risk_score * 100), fill: '#8b5cf6' },
    { name: 'Final', score: finalPct, fill: riskColor },
  ].filter(Boolean) as { name: string; score: number; fill: string }[];

  return (
    <div className="section">
      <div className="container">

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 36, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="badge badge-blue" style={{ marginBottom: 12 }}>📊 Analysis Complete</div>
            <h1 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)' }}>
              <span className="gradient-text">Diagnostic Results</span>
            </h1>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-secondary btn-sm" onClick={() => { resetAll(); navigate('/analysis'); }}>
              🔄 New Analysis
            </button>
          </div>
        </div>

        {/* Main result card */}
        <div
          className="card card-glow"
          style={{
            marginBottom: 28,
            background: `linear-gradient(135deg, rgba(${finalPct >= 70 ? '244,63,94' : finalPct >= 40 ? '245,158,11' : '16,185,129'},0.08), var(--bg-card))`,
            borderColor: `rgba(${finalPct >= 70 ? '244,63,94' : finalPct >= 40 ? '245,158,11' : '16,185,129'},0.35)`,
          }}
        >
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'center' }}>
            <RiskGauge probability={fusion.final_probability} />
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10 }}>
                <h2 style={{ fontSize: '1.6rem' }}>Overall TB Risk</h2>
                <span className={`badge ${riskBadge}`} style={{ fontSize: '0.85rem', padding: '4px 14px' }}>
                  {fusion.risk_level}
                </span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: 16 }}>
                {fusion.recommendation}
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {fusion.modalities_used.map(m => (
                  <span key={m} className="badge badge-blue">{m === 'xray' ? '🩻 X-Ray' : m === 'audio' ? '🎙️ Audio' : '📋 Clinical'}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Score breakdown */}
        <div className="grid-2" style={{ marginBottom: 28 }}>

          {/* Bar chart */}
          <div className="card">
            <h3 style={{ marginBottom: 20 }}>Modality Scores</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={barData} barSize={36}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} unit="%" />
                <Tooltip
                  contentStyle={{ background: '#0d1530', border: '1px solid #1e3a5f', borderRadius: 10, color: '#f0f6ff' }}
                  formatter={(v: number) => [`${v}%`, 'TB Probability']}
                />
                <Bar dataKey="score" radius={[6, 6, 0, 0]}
                  fill="#3b82f6"
                  // Use per-entry fill via Cell
                  isAnimationActive
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Radar */}
          <div className="card">
            <h3 style={{ marginBottom: 20 }}>Multi-Modal Radar</h3>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Radar name="Score" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.25} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detail cards */}
        <div className="grid-3" style={{ marginBottom: 28 }}>

          {/* X-Ray details */}
          {xray && (
            <div className="card">
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontSize: '1.5rem' }}>🩻</span>
                <h3>X-Ray CNN</h3>
              </div>
              {xrayImage && (
                <img src={xrayImage} alt="X-ray" style={{ width: '100%', borderRadius: 8, marginBottom: 14, maxHeight: 140, objectFit: 'cover' }} />
              )}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <ScoreBar label="TB Probability" value={xray.tb_probability} color="linear-gradient(90deg,#3b82f6,#06b6d4)" />
                <ScoreBar label="Confidence" value={xray.confidence} color="linear-gradient(90deg,#8b5cf6,#3b82f6)" />
              </div>
              <div className="divider" />
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 8 }}>Findings:</p>
                {xray.findings.map(f => (
                  <div key={f} style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', padding: '3px 0' }}>
                    • {f}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Audio details */}
          {audio && (
            <div className="card">
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontSize: '1.5rem' }}>🎙️</span>
                <h3>Audio MFCC</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
                <ScoreBar label="TB Probability" value={audio.tb_probability} color="linear-gradient(90deg,#06b6d4,#0891b2)" />
                <ScoreBar label="Confidence" value={audio.confidence} color="linear-gradient(90deg,#8b5cf6,#3b82f6)" />
              </div>
              <div className="divider" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.83rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Cough Type</span>
                  <span className="badge badge-cyan" style={{ fontSize: '0.72rem' }}>{audio.cough_type}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.83rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>MFCC Variance</span>
                  <span>{audio.features.mfcc_variance}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.83rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Spectral Centroid</span>
                  <span>{audio.features.spectral_centroid} Hz</span>
                </div>
              </div>
            </div>
          )}

          {/* Clinical details */}
          {clinical && (
            <div className="card">
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontSize: '1.5rem' }}>📋</span>
                <h3>Clinical Score</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
                <ScoreBar
                  label="Risk Score"
                  value={clinical.risk_score}
                  color={
                    clinical.risk_level === 'High'
                      ? 'linear-gradient(90deg,#f43f5e,#dc2626)'
                      : clinical.risk_level === 'Moderate'
                      ? 'linear-gradient(90deg,#f59e0b,#d97706)'
                      : 'linear-gradient(90deg,#10b981,#059669)'
                  }
                />
              </div>
              <div className="divider" />
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.83rem' }}>Risk Level</span>
                <span className={`badge ${clinical.risk_level === 'High' ? 'badge-rose' : clinical.risk_level === 'Moderate' ? 'badge-amber' : 'badge-green'}`}>
                  {clinical.risk_level}
                </span>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 10 }}>
                Based on WHO clinical TB screening criteria with 13-point symptom evaluation.
              </p>
            </div>
          )}
        </div>

        {/* Disclaimer */}
        <div className="alert alert-warning">
          ⚠️ <strong>Medical Disclaimer:</strong> This tool is intended for screening support only and does not replace professional medical diagnosis. Always consult a qualified healthcare provider for clinical decisions.
        </div>
      </div>
    </div>
  );
}
