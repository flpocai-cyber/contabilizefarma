import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { ChartNoAxesCombined, Coins } from 'lucide-react';

const metrics = [
  { value: 275, label: 'Faturamento administrado', prefix: 'Mais de ', icon: Coins, detail: 'Faturamento anual das farmácias e drogarias atendidas pela Contabilize Farma.' },
  { value: 7, label: 'Economia tributária média', prefix: '', icon: ChartNoAxesCombined, detail: 'Economia média anual em tributos entre os regimes tributários dos clientes atendidos.' },
];

const regimes = [
  { label: 'Simples Nacional', share: 65, color: '#c39116' },
  { label: 'Lucro Real', share: 25, color: '#86898d' },
  { label: 'Lucro Presumido', share: 10, color: '#a25324' },
];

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
  const active = regimes[selected];

  return (
    <figure className="tax-chart" aria-labelledby="regime-title" aria-describedby="regime-note">
      <figcaption id="regime-title">Distribuição por regime tributário</figcaption>
      <p id="regime-note" className="chart-note">Dados ilustrativos da referência visual.</p>
      <div className="chart-layout">
        <img className="chart-pie" src="/grafico-3d.png" width="1417" height="1110" alt="" loading="lazy" />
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
        </> : <p>Selecione um regime na legenda para ver a proporção.</p>}
      </div>
    </figure>
  );
}
