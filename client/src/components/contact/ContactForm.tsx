import { useState, type FormEvent } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Errors = Partial<Record<'name' | 'email' | 'message', string[]>>;

const API = (import.meta.env.VITE_API_URL ?? '') + '/api/contact';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [note, setNote] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    setStatus('sending');
    setErrors({});
    setNote('');
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        form.reset();
        setStatus('sent');
        setNote('Thanks, your message is in. I’ll reply soon.');
        return;
      }
      setStatus('error');
      if (res.status === 400 && data.errors) {
        setErrors(data.errors);
        setNote('Please check the highlighted fields.');
      } else {
        setNote(data.error ?? 'Something went wrong. Please email me instead.');
      }
    } catch {
      setStatus('error');
      setNote('Network error. Please email me instead.');
    }
  }

  const field = (name: keyof Errors, label: string, el: 'input' | 'textarea', type = 'text') => {
    const err = errors[name]?.[0];
    const props = {
      id: `f-${name}`,
      name,
      required: true,
      'aria-invalid': err ? true : undefined,
      'aria-describedby': err ? `f-${name}-err` : undefined,
    };
    return (
      <div className="field">
        <label htmlFor={props.id} className="mono">
          {label}
        </label>
        {el === 'input' ? (
          <input {...props} type={type} autoComplete={name} maxLength={name === 'email' ? 254 : 80} />
        ) : (
          <textarea {...props} minLength={10} maxLength={2000} />
        )}
        {err && (
          <span id={`f-${name}-err`} className="field__error">
            {err}
          </span>
        )}
      </div>
    );
  };

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {field('name', 'Name', 'input')}
      {field('email', 'Email', 'input', 'email')}
      {field('message', 'Message', 'textarea')}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="f-company">Company</label>
        <input id="f-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <button className="btn btn--primary" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
          <span className="arrow" aria-hidden="true">→</span>
        </button>
      </div>
      <p className="form__status" data-state={status} role="status" aria-live="polite">
        {note}
      </p>
    </form>
  );
}
