import { useState } from 'react';

const FIELDS = [
  { name: 'make', id: 'sell-make', label: 'Make and model', type: 'text', placeholder: 'Hyundai i20 Sportz' },
  { name: 'year', id: 'sell-year', label: 'Year', type: 'text', inputMode: 'numeric', placeholder: '2019' },
  { name: 'km', id: 'sell-km', label: 'Kilometres driven', type: 'text', inputMode: 'numeric', placeholder: '45,000' },
  { name: 'phone', id: 'sell-phone', label: 'Mobile number', type: 'tel', placeholder: '98XXXXXXXX' },
];

export default function SellForm() {
  const [values, setValues] = useState({ make: '', year: '', km: '', phone: '' });
  const [invalid, setInvalid] = useState({});
  const [message, setMessage] = useState('');

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();

    const bad = {};
    FIELDS.forEach((f) => {
      if (!values[f.name].trim()) bad[f.name] = true;
    });
    if (!/^[6-9]\d{9}$/.test(values.phone.replace(/\D/g, ''))) bad.phone = true;

    setInvalid(bad);

    if (Object.keys(bad).length > 0) {
      setMessage('Please fill every field and enter a 10-digit mobile number.');
      return;
    }

    try {
      const response = await fetch('/api/sell-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error('We could not save your request. Please try again.');

      setMessage('Thanks. We will call you soon to book the inspection.');
      setValues({ make: '', year: '', km: '', phone: '' });
    } catch (requestError) {
      setMessage(requestError.message);
    }
  };

  return (
    <section className="container section" id="sell">
      <div className="sell-panel">
        <div className="sell-copy">
          <h2 className="h2-sm">Selling your car? Get an offer.</h2>
          <p>Tell us about the car. We inspect it, name a price, and pay on the same day if you accept.</p>
        </div>

        <form className="sell-form" onSubmit={onSubmit} noValidate>
          {FIELDS.map((f) => (
            <div className="field" key={f.name}>
              <label htmlFor={f.id}>{f.label}</label>
              <input
                id={f.id}
                name={f.name}
                type={f.type}
                inputMode={f.inputMode}
                placeholder={f.placeholder}
                value={values[f.name]}
                onChange={onChange}
                className={invalid[f.name] ? 'invalid' : ''}
                required
              />
            </div>
          ))}
          <div className="field full">
            <button className="btn btn-dark" type="submit">Get my offer</button>
            {message && <p className="form-msg" role="status">{message}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
