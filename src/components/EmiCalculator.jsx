import { useMemo, useState } from 'react';
import { calcEmi, inr, lakh } from '../utils/money.js';

function Slider({ id, label, display, min, max, step, value, onChange }) {
  return (
    <div className="slider">
      <label htmlFor={id}>
        <span>{label}</span>
        <b>{display}</b>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </div>
  );
}

export default function EmiCalculator() {
  const [price, setPrice] = useState(8);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(5);

  const result = useMemo(() => calcEmi(price, down, rate, years), [price, down, rate, years]);

  return (
    <section className="container section" id="emi">
      <div className="emi-panel">
        <div className="emi-controls">
          <h2 className="h2-sm">What will the EMI be?</h2>
          <Slider id="emi-price" label="Car price" display={lakh(price)} min={2} max={25} step={0.5} value={price} onChange={setPrice} />
          <Slider id="emi-down" label="Down payment" display={`${down}% · ${inr((price * 100000 * down) / 100)}`} min={0} max={50} step={5} value={down} onChange={setDown} />
          <Slider id="emi-rate" label="Interest rate (per year)" display={`${rate}%`} min={7} max={16} step={0.5} value={rate} onChange={setRate} />
          <Slider id="emi-years" label="Loan period" display={years + (years === 1 ? ' year' : ' years')} min={1} max={7} step={1} value={years} onChange={setYears} />
        </div>

        <div className="emi-result" aria-live="polite">
          <p className="result-eyebrow">Monthly EMI</p>
          <p className="emi-big">{inr(result.emi)}</p>
          <dl>
            <div><dt>Loan amount</dt><dd>{inr(result.loan)}</dd></div>
            <div><dt>Total interest</dt><dd>{inr(result.interest)}</dd></div>
            <div><dt>Total you pay the bank</dt><dd>{inr(result.total)}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
