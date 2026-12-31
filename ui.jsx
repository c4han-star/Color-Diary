// Shared UI pieces for the cover and vision board screens. Loaded first.
const { useState, useRef, useEffect, useCallback } = React;

const ICONS = {
  photo: 'M3 5Q10 4 20.4 3.7L21 19.7Q10 19.4 3.4 20Q2.7 11 3 5ZM3.5 15.5Q8 8.8 9.4 10.3L14 15M12 13Q16.5 8 17.5 10.5L21 14.3M14 7.3c1.5-.5 1.5 1.5.2 1.2s-.6-1.4.2-1.3',
  cut:'M10.3 14.6C4 10 .5 17 4.5 20C8 22.5 10.8 19.5 10.3 14.6L18.6 3.2Q18 7.3 13 11M14.3 15.6C13 21 19 22.8 20.8 18.4C22.5 13.3 16.5 12.3 14.3 15.6Q6 8 5 3.4L10.8 9.5',
  text:'M2.5 19.8Q5.8 8.2 9 4.1Q11.1 8.6 13.4 19.3M2.7 14.2Q8 13 13.2 13.2M20.5 12.4C17.8 9.5 13.5 16.7 15.4 18.9C17.2 20.9 20.3 14.5 20.6 11.7Q19.3 20 22.4 19.3',
  sticker:'M9.1 8C4-1 17-1 14 8C21.6.4 25.5 13.1 16 12Q25.1 16.6 19 20C15.5 22 13 16 12.6 15.4C11.4 25.7 1 21 8 14C-2.7 16 1.1 4 9.1 8ZM10.7 10C12.4 8.7 15 11.6 12.8 13S8.4 11.6 10.7 10Z',
  drop:'M12 2.4C9.9 6.5 3.8 10.8 4.7 16C6.2 24.3 20.5 22.5 19.4 14C19.2 10.3 13.3 5.4 12 2.4ZM8.3 14C8 15.4 8.8 17 10.6 17.5',
  size:'M4 9L3.8 3.6L10.2 3M15.3 3.6L20 3.8Q20.2 5 20 9M20.6 14.7L20.2 20.4L14.5 20.8M9 20L3.9 20L3.6 14M8.3 15.8Q10 12 15.3 8.3M11.9 8.5L15.7 8L15 12',
  undo:'M9 4Q7 5.3 2.8 10L9.6 13.6M3.2 10C19.7 3 25.7 16 15.7 19.2Q13 20 10.7 19.5',
  front:'M4.3 4.7Q11.3 3.7 19.7 4M11.5 21L12.2 8M6.4 13.8L12 7.9Q15 10 17.4 13',
  back:'M4 20Q13 20.6 20 19.4M11.5 3.3L12 16M6.4 11L12.2 16.1L17.3 10',
  copy:'M8 8L20 7Q20.6 13 20 20L8 20.7Z M4.5 15.6L3.6 4Q12 3 15.7 3.5',
  trash:'M3.2 6.9Q11 6 21 6M9 6.4Q11-1 15 6.2M6 7L7.3 20Q14 21.3 17.7 20L19 6.3M10.1 10.3L10.8 16.4M14.5 10L14 16',
  save:'M11.5 2.6Q11.3 9.8 12 15M6 9L12 15.6Q15.7 11.6 18 8.6M3.2 16.3L3.6 20.4Q12 21 20 19.9L20.5 15.1',
  shuffle:'M3.1 6.8C12.6 4.7 11 19 20 17L17.4 14.2M20.5 17L17.7 20.2M3.2 17.6Q8 18 10 13.5M13.6 9Q15 5.7 20.4 6.1L17.1 3.2M20.4 6.4L17.7 9.1',
  turn:'M19.6 8C14 0 2.3 5.1 4.1 14C6 23.7 20.4 21.3 20.1 13M20 3.7L20.4 9.3L14.8 8.5',
  plus:'M11.6 4.3Q11.1 10.5 12 20M4 12Q11 11.1 20.4 11.3',
  edit:'M4.1 15.3L15.8 3.8Q17.7 2.3 20.1 6.5L9 18.7L3 20.5Z M14 6.4L17.6 9M4 15.1L9 18.7',
  info:'M14.2 3.9C3.3.8-1.9 18.6 9.6 20.7C23.2 23.4 24.9 4 12.9 3M12.5 8L12.5 8.3M10.5 12L12.3 11L11.7 16.2L13.6 15.8',
  calendar:'M3 6L20.4 5.2L20.7 19.7Q12 20.7 3.4 20.1ZM3.1 10Q13 9.2 20.4 9.6M7.3 3.1L8 7.2M16.4 2.8L16 7M8 15L11 17L15.5 12.7',
  split:'M4.5 3.5Q12 3 19 3.8L19.4 20L4 20.6ZM4.5 12Q12 10.7 19 11.6',
  layouts:'M3.4 4.4L10 3L10.3 11L3.7 11ZM14 4L20 5L20 9.1L14 8.2ZM3 15L9.2 14.5L10 20L3.8 20.3ZM14 12.1L21 13L19.2 21L13 20Z',
};
const Icon = ({ name, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={size < 16 ? 2.35 : 1.96} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[name]} /></svg>
);

function Section({ label, value, action, children }) {
  return (
    <div>
      <div className="sec-top"><span>{label}</span>{action || (value != null && <output>{value}</output>)}</div>
      {children}
    </div>
  );
}
const Switch = ({ on, onChange, label }) => (
  <button className="switch" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)}><i /></button>
);
const Choice = ({ value, options, onChange, wide, label }) => (
  <div className={'seg' + (wide ? ' wide' : '')} role="group" aria-label={label}>
    {options.map(([id, text]) => <button key={id} aria-pressed={value === id} onClick={() => onChange(id)}>{text}</button>)}
  </div>
);
function ColorPicker({ color, onChange, onRandom, palette = [], label, randomLabel }) {
  return (
    <div className="swatches">
      <div className="sw sw-pick" style={{ background: color, color: getTextColor(color) }}>
        <input type="color" value={color} onChange={e => onChange(e.target.value)} aria-label={`${label || ''} ${color}`} />
        <Icon name="edit" size={14} />
      </div>
      {[...new Set(palette)].map(c => <button key={c} className="sw" aria-pressed={c === color} aria-label={c} title={c} style={{ background: c }} onClick={() => onChange(c)} />)}
      {onRandom && <button className="btn btn-bare" style={{ minHeight: 28, minWidth: 30, padding: 0 }} onClick={onRandom} aria-label={randomLabel} title={randomLabel}><Icon name="shuffle" size={17} /></button>}
    </div>
  );
}

function hexToHsl(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2;
  const h = !d ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l];
}
function hslToHex(h, s, l) {
  const a = s * Math.min(l, 1 - l), f = n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); };
  return `#${f(0)}${f(8)}${f(4)}`;
}
// Yellows and greens look far brighter than blues at the same saturation, so hold them back
const calm = (h, s) => Math.min(1, s) * (h > 40 && h < 165 ? 0.45 : 1);
const INK = '#141414';
