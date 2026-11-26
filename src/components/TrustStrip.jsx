const ITEMS = [
  { label: 'Inspected', title: 'Report with every car', text: 'Engine, body, tyres and electricals checked.' },
  { label: 'Papers', title: 'RC, insurance, challans', text: 'Verified and shown before you pay.' },
  { label: 'Test drive', title: 'Drive first, pay later', text: 'Bring your own mechanic if you like.' },
  { label: 'Finance', title: 'Loan help available', text: 'EMI options from partner banks.' },
];

export default function TrustStrip() {
  return (
    <section className="trust" aria-label="Why buy from us">
      <div className="container">
        <div className="trust-grid">
          {ITEMS.map((i) => (
            <div className="trust-item" key={i.label}>
              <span className="trust-label">{i.label}</span>
              <strong>{i.title}</strong>
              <p>{i.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
