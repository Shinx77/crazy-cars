const STEPS = [
  { title: 'Pick a car', text: 'Filter by brand and budget. Each listing shows kilometres, fuel, gearbox and the asking price.' },
  { title: 'Take a test drive', text: 'Book a slot at the lot. Bring your own mechanic if you want a second opinion.' },
  { title: 'Check the papers', text: 'RC, insurance, service history and pending challans are shown before any money moves.' },
  { title: 'Pay and drive home', text: 'Pay in full or finance part of it. We handle the ownership transfer paperwork.' },
];

export default function HowItWorks() {
  return (
    <section className="container section" id="how">
      <h2>From first look to keys in hand</h2>
      <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <span className="step-no">{i + 1}</span>
            <strong>{s.title}</strong>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
