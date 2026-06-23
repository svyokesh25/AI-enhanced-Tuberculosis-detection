import type { CombinedResult } from '../types';

const BASE = '/api';

export async function analyzeXray(imageBase64: string) {
  const res = await fetch(`${BASE}/analyze/xray`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image: imageBase64 }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function analyzeAudio(audioBase64: string) {
  const res = await fetch(`${BASE}/analyze/audio`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ audio: audioBase64 }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function analyzeSymptoms(symptoms: Record<string, unknown>) {
  const res = await fetch(`${BASE}/analyze/symptoms`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ symptoms }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function analyzeCombined(payload: {
  image?: string;
  audio?: string;
  symptoms?: Record<string, unknown>;
}): Promise<CombinedResult> {
  const res = await fetch(`${BASE}/analyze/combined`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function checkHealth() {
  const res = await fetch(`${BASE}/health`);
  return res.json();
}
