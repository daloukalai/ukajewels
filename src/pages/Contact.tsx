import { useState } from 'react';
import {
  BRAND,
  CONTACT_FORM_ACCESS_KEY,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from '../data/site';
import styles from './Contact.module.css';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real visitors never see or tick this hidden box.
    if (data.get('botcheck')) return;

    if (!CONTACT_FORM_ACCESS_KEY) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: CONTACT_FORM_ACCESS_KEY,
          subject: `New message from the ${BRAND} website`,
          from_name: `${BRAND} website`,
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
        }),
      });
      const json = (await res.json()) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error('Send failed');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.header}>
        <h1>Get in Touch</h1>
        <p>Questions about sizing, care, or an order? We&rsquo;d love to help.</p>
      </div>

      <div className={styles.layout}>
        <form className={styles.form} onSubmit={handleSubmit}>
          {status === 'sent' ? (
            <p className={styles.success}>
              Thank you! Your message has been sent — we&rsquo;ll get back to you soon.
            </p>
          ) : (
            <>
              <input
                type="checkbox"
                name="botcheck"
                className="visually-hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <label className={styles.field}>
                Name
                <input type="text" name="name" required />
              </label>
              <label className={styles.field}>
                Email
                <input type="email" name="email" required />
              </label>
              <label className={styles.field}>
                Message
                <textarea name="message" rows={5} required />
              </label>
              {status === 'error' && (
                <p className={styles.error} role="alert">
                  Sorry, your message couldn&rsquo;t be sent right now. Please message us on
                  WhatsApp at {WHATSAPP_DISPLAY} instead.
                </p>
              )}
              <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </button>
            </>
          )}
        </form>

        <div className={styles.details}>
          <div>
            <h2>WhatsApp (fastest)</h2>
            <p>{WHATSAPP_DISPLAY} · WhatsApp only, no calls</p>
            <a
              href={whatsappLink()}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: 12 }}
            >
              Chat on WhatsApp
            </a>
          </div>
          <div>
            <h2>Support Hours</h2>
            <p>Mon–Sat, 10am–6pm</p>
          </div>
          <div>
            <h2>Follow Us</h2>
            <p>
              Instagram:{' '}
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                {INSTAGRAM_HANDLE}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
