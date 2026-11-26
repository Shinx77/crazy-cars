import { calcEmi, inr, lakh } from '../utils/money.js';

function CarArt({ color }) {
  return (
    <svg viewBox="0 0 480 190" aria-hidden="true">
      <path d="M30 130 L48 94 Q60 72 96 68 L158 36 Q184 24 226 24 L304 24 Q346 28 372 58 L420 72 Q450 78 452 112 L452 136 Q452 144 444 144 L38 144 Q28 144 30 130 Z" fill={color} />
      <path d="M118 76 L168 48 Q188 38 220 38 L240 38 L240 76 Z" fill="#FFFFFF" opacity="0.75" />
      <path d="M254 38 L300 38 Q330 42 350 64 L362 76 L254 76 Z" fill="#FFFFFF" opacity="0.75" />
      <circle cx="120" cy="146" r="30" fill="#FFFFFF" stroke="#0E1726" strokeWidth="10" />
      <circle cx="120" cy="146" r="8" fill="#0E1726" />
      <circle cx="372" cy="146" r="30" fill="#FFFFFF" stroke="#0E1726" strokeWidth="10" />
      <circle cx="372" cy="146" r="8" fill="#0E1726" />
    </svg>
  );
}

export default function CarCard({ car }) {
  const emi = calcEmi(car.price, 20, 10, 5).emi;

  return (
    <article className="car-card">
      <div className="car-art" style={{ background: car.tint }}>
        <span className="car-tag">{car.tag}</span>
        <CarArt color={car.color} />
      </div>
      <div className="car-body">
        <div>
          <h3 className="car-name">{car.name}</h3>
          <p className="car-specs">{car.specs}</p>
        </div>
        <div className="car-price-row">
          <span className="car-price">{lakh(car.price)}</span>
          <span className="car-emi">EMI from {inr(emi)}/mo*</span>
        </div>
        <a className="car-btn" href="#contact">Book a test drive</a>
      </div>
    </article>
  );
}
