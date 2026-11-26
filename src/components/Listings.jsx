import { useMemo, useState } from 'react';
import CarCard from './CarCard.jsx';
import { BRANDS, BUDGETS, CARS, inBudget } from '../data/cars.js';

function Chips({ label, options, value, onChange }) {
  return (
    <div className="filter-row">
      <span className="filter-label">{label}</span>
      <div className="chips">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            className="chip"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Listings() {
  const [brand, setBrand] = useState('All');
  const [budget, setBudget] = useState('Any');

  const cars = useMemo(
    () => CARS.filter((c) => (brand === 'All' || c.brand === brand) && inBudget(c.price, budget)),
    [brand, budget]
  );

  return (
    <section className="container section" id="cars">
      <div className="section-head">
        <h2>Cars on the lot</h2>
        <p className="note">Sample listings. Replace with your real stock in src/data/cars.js.</p>
      </div>

      <div className="filters">
        <Chips label="Brand" options={BRANDS} value={brand} onChange={setBrand} />
        <Chips label="Budget" options={BUDGETS} value={budget} onChange={setBudget} />
      </div>

      <p className="result-line" aria-live="polite">
        {cars.length === 1 ? '1 car available' : `${cars.length} cars available`}
      </p>

      <div className="car-grid">
        {cars.map((c) => (
          <CarCard key={c.id} car={c} />
        ))}
      </div>

      {cars.length === 0 && (
        <p className="no-results">
          No cars match this brand and budget. Try another budget, or leave your number and we will
          call when one comes in.
        </p>
      )}

      <p className="note small">
        *Estimate for a 5-year loan at 10% with 20% down. Final rate depends on the lender and your profile.
      </p>
    </section>
  );
}
