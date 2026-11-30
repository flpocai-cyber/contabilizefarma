import { useEffect, useId, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { ChartNoAxesCombined, Coins } from 'lucide-react';

const metrics = [
  { value: 275, label: 'Faturamento administrado', prefix: 'Mais de ', icon: Coins, detail: 'Faturamento anual das farmácias e drogarias atendidas pela Contabilize Farma.' },
  { value: 7, label: 'Economia tributária média', prefix: '', icon: ChartNoAxesCombined, detail: 'Economia média anual em tributos entre os regimes tributários dos clientes atendidos.' },
];

const regimes = [
  { label: 'Simples Nacional', share: 65, color: '#62862f', text: '#fff' },
  { label: 'Lucro Real', share: 25, color: '#ffcc43', text: '#172734' },
  { label: 'Lucro Presumido', share: 10, color: '#bc422e', text: '#fff' },
];

function point(percent, radius) {
  const angle = (percent / 100) * 2 * Math.PI - Math.PI / 2;
  return [100 + radius * Math.cos(angle), 100 + radius * Math.sin(angle)];
}

let cumulative = 0;
const slices = regimes.map((regime) => {
  const start = cumulative;
  cumulative += regime.share;
  const [cx, cy] = point(start + regime.share / 2, 61);
  const arc = `M 100 100 L ${point(start, 91).join(' ')} A 91 91 0 ${regime.share > 50 ? 1 : 0} 1 ${point(cumulative, 91).join(' ')} Z`;
  return { ...regime, arc, cx, cy };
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
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduceMotion = useReducedMotion();
  const mask = useId();
  const active = regimes[selected];

  return (
    <figure ref={ref} className="tax-chart" aria-labelledby="regime-title" aria-describedby="regime-note">
      <figcaption id="regime-title">Distribuição por regime tributário</figcaption>
      <p id="regime-note" className="chart-note">Dados ilustrativos da referência visual.</p>
      <div className="chart-layout">
        <svg className="chart-pie" viewBox="0 0 200 200" aria-hidden="true">
          <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
            <motion.circle cx="100" cy="100" r="51" fill="none" stroke="white" strokeWidth="104" transform="rotate(-90 100 100)"
              initial={false} animate={{ pathLength: inView || reduceMotion ? 1 : 0 }} transition={{ duration: reduceMotion ? 0 : 1.05, ease: 'easeOut' }} />
          </mask>
          <g mask={reduceMotion ? undefined : `url(#${mask})`}>
            {slices.map(({ label, share, color, text, arc, cx, cy }, index) => (
              <g key={label} className={`pie-segment${selected === index ? ' selected' : ''}`} onClick={() => setSelected(index)}>
                <path d={arc} fill={color} />
                <text x={cx} y={cy} fill={text} textAnchor="middle" dominantBaseline="central">{share}%</text>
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
