import { useState } from 'react';

export default function FormField({ id, label, type = 'text', placeholder, required, autoComplete }) {
  const [visible, setVisible] = useState(false);
  const input = (
    <input
      id={id}
      name={id}
      type={visible ? 'text' : type}
      className="form-input"
      placeholder={placeholder}
      required={required}
      autoComplete={autoComplete}
    />
  );

  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>{label}</label>
      {type === 'password' ? (
        <div className="relative">
          {input}
          <button
            type="button"
            className="password-toggle"
            aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
            aria-pressed={visible}
            onClick={() => setVisible(previous => !previous)}
          >👁</button>
        </div>
      ) : input}
    </div>
  );
}
