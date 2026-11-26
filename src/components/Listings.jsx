import { useEffect, useMemo, useState } from 'react';
import CarCard from './CarCard.jsx';
import { BRANDS, BUDGETS, inBudget } from '../data/cars.js';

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
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    fetch('/api/cars')
      .then((response) => {
        if (!response.ok) throw new Error('Could not load car listings.');
        return response.json();
      })
      .then((data) => {
        if (active) setCars(data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const visibleCars = useMemo(
    () => cars.filter((c) => (brand === 'All' || c.brand === brand) && inBudget(c.price, budget)),
    [cars, brand, budget]
  );

  return (
    <section className="container section" id="cars">
      <div className="section-head">
        <h2>Cars on the lot</h2>
        <p className="note">Browse our latest stock.</p>
      </div>

      <div className="filters">
        <Chips label="Brand" options={BRANDS} value={brand} onChange={setBrand} />
        <Chips label="Budget" options={BUDGETS} value={budget} onChange={setBudget} />
      </div>

      <p className="result-line" aria-live="polite">
        {loading
          ? 'Loading cars...'
          : visibleCars.length === 1
            ? '1 car available'
            : `${visibleCars.length} cars available`}
      </p>

      {error && <p className="no-results" role="alert">{error}</p>}

      <div className="car-grid">
        {visibleCars.map((c) => (
          <CarCard key={c.id} car={c} />
        ))}
      </div>

      {!loading && !error && visibleCars.length === 0 && (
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
