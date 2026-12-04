import { useEffect, useId, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { ChartNoAxesCombined, Coins } from 'lucide-react';

const metrics = [
  { value: 275, label: 'Faturamento administrado', prefix: 'Mais de ', icon: Coins, detail: 'Faturamento anual das farmácias e drogarias atendidas pela Contabilize Farma.' },
  { value: 7, label: 'Economia tributária média', prefix: '', icon: ChartNoAxesCombined, detail: 'Economia média anual em tributos entre os regimes tributários dos clientes atendidos.' },
];

const regimes = [
  { label: 'Simples Nacional', share: 65, color: '#62862f', light: '#759942', side: '#354e1d', text: '#fff' },
  { label: 'Lucro Real', share: 25, color: '#ffcc43', light: '#ffdc73', side: '#ad7518', text: '#172734' },
  { label: 'Lucro Presumido', share: 10, color: '#bc422e', light: '#d0533e', side: '#792b23', text: '#fff' },
];

const radius = 91;
const tilt = 0.64;
const centerY = 82;
const depth = 20;

function point(percent, radius) {
  const angle = (percent / 100) * 2 * Math.PI - Math.PI / 2;
  return [100 + radius * Math.cos(angle), centerY + radius * Math.sin(angle) * tilt];
}

function frontWall(start, end) {
  const left = Math.max(start, 25);
  const right = Math.min(end, 75);
  if (left >= right) return null;

  const [x1, y1] = point(left, radius);
  const [x2, y2] = point(right, radius);
  const ellipse = `${radius} ${radius * tilt} 0 0`;
  return `M ${x1} ${y1} A ${ellipse} 1 ${x2} ${y2} v ${depth} A ${ellipse} 0 ${x1} ${y1 + depth} Z`;
}

let cumulative = 0;
const slices = regimes.map((regime) => {
  const start = cumulative;
  cumulative += regime.share;
  const [cx, cy] = point(start + regime.share / 2, 61);
  const arc = `M 100 ${centerY} L ${point(start, radius).join(' ')} A ${radius} ${radius * tilt} 0 ${regime.share > 50 ? 1 : 0} 1 ${point(cumulative, radius).join(' ')} Z`;
  return { ...regime, arc, wall: frontWall(start, cumulative), cx, cy };
});

export function AnimatedValue({ value, label, children }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(value);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const animation = animate(0, value, { duration: 1.35, ease: 'easeOut', onUpdate: (number) => setCount(Math.round(number)) });
    return () => animation.stop();
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref}>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true">{children(count)}</span>
    </span>
  );
}

export function BusinessMetrics() {
  return (
    <div className="metric-grid" aria-label="Indicadores anuais">
      {metrics.map(({ value, label, prefix, icon: Icon, detail }) => (
        <details key={label} className="metric-card icon-motion">
          <summary>
            <Icon className="feature-icon" aria-hidden="true" />
            <span>
              <strong><AnimatedValue value={value} label={`${prefix}R$ ${value} milhões por ano`}>{(count) => <>{prefix}R$ {count} {count === 1 ? 'milhão' : 'milhões'}<span className="metric-unit">/ano</span></>}</AnimatedValue></strong>
              <span className="metric-label">{label}</span>
            </span>
            <span className="metric-toggle" aria-hidden="true" />
          </summary>
          <p>{detail}</p>
        </details>
      ))}
    </div>
  );
}

export function TaxRegimeChart() {
  const [selected, setSelected] = useState(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const chartId = useId();
  const active = regimes[selected];

  return (
    <figure className="tax-chart" aria-labelledby="regime-title" aria-describedby="regime-note">
      <figcaption id="regime-title">Distribuição por regime tributário</figcaption>
      <p id="regime-note" className="chart-note">Dados ilustrativos da referência visual.</p>
      <div className="chart-layout">
        <svg ref={ref} className="chart-pie" viewBox="0 10 200 168" aria-hidden="true">
          <defs>
            {slices.map(({ label, color, light }, index) => (
              <linearGradient id={`${chartId}-face-${index}`} key={label} x2="0" y2="1">
                <stop stopColor={light} /><stop offset="1" stopColor={color} />
              </linearGradient>
            ))}
            <radialGradient id={`${chartId}-shadow`}>
              <stop stopColor="#102747" stopOpacity=".28" /><stop offset="1" stopColor="#102747" stopOpacity="0" />
            </radialGradient>
            <mask id={`${chartId}-reveal`} maskUnits="userSpaceOnUse" x="0" y="10" width="200" height="168">
              <motion.circle cx="100" cy={centerY} r="50" fill="none" stroke="white" strokeWidth="102"
                transform={`rotate(-90 100 ${centerY})`} initial={false}
                animate={{ pathLength: inView || reduceMotion ? 1 : 0 }}
                transition={{ duration: reduceMotion ? 0 : 1.45, ease: 'easeInOut' }} />
            </mask>
          </defs>
          <motion.ellipse className="pie-shadow" cx="104" cy="155" rx="92" ry="19"
            pointerEvents="none" fill={`url(#${chartId}-shadow)`} initial={false}
            animate={{ opacity: inView || reduceMotion ? 1 : 0 }}
            transition={reduceMotion ? { duration: 0 } : { delay: .4, duration: .65 }} />
          <g className="pie-body" mask={reduceMotion ? undefined : `url(#${chartId}-reveal)`}>
            {slices.map(({ label, wall, side }, index) => wall && (
              <path key={label} className="pie-wall" d={wall} fill={side} onClick={() => setSelected(index)} />
            ))}
            {slices.map(({ label, share, text, arc, cx, cy }, index) => (
              <g key={label} className={`pie-segment${selected === index ? ' selected' : ''}`} onClick={() => setSelected(index)}>
                <path d={arc} fill={`url(#${chartId}-face-${index})`} />
                <text x={cx} y={cy} fill={text} className={text === '#fff' ? 'pie-label-light' : undefined} textAnchor="middle" dominantBaseline="central">{share}%</text>
              </g>
            ))}
          </g>
        </svg>
        <ul className="chart-legend" aria-label="Segmentos do gráfico">
          {regimes.map(({ label, share, color }, index) => (
            <li key={label}>
              <button type="button" aria-pressed={selected === index} aria-controls="regime-detail" onClick={() => setSelected(index)}>
                <span className="chart-key" style={{ backgroundColor: color }} aria-hidden="true" />
                <span>{label}</span><strong>{share}%</strong>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div id="regime-detail" className="chart-detail" aria-live="polite" aria-atomic="true">
        {active ? <>
          <strong>{active.label} · {active.share}%</strong>
          <p>{active.share} de cada 100 clientes estão no regime {active.label}.</p>
          <div className="chart-bar" aria-hidden="true"><span key={active.label} style={{ width: `${active.share}%`, backgroundColor: active.color }} /></div>
        </> : <p>Selecione um segmento para ver o percentual e a proporção.</p>}
      </div>
    </figure>
  );
}
