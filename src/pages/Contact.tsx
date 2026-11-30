import { useState } from 'react';
import { WHATSAPP_DISPLAY, whatsappLink } from '../data/site';
import styles from './Contact.module.css';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.header}>
        <h1>Get in Touch</h1>
        <p>Questions about sizing, care, or an order? We&rsquo;d love to help.</p>
      </div>

      <div className={styles.layout}>
        <form className={styles.form} onSubmit={handleSubmit}>
          {submitted ? (
            <p className={styles.success}>
              Thanks for reaching out! This is a preview site, so messages aren&rsquo;t sent yet —
              but the real inbox is coming soon.
            </p>
          ) : (
            <>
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
              <button type="submit" className="btn btn-primary">
                Send Message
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
            <h2>Email</h2>
            <p>hello@ukajewels.com</p>
          </div>
          <div>
            <h2>Support Hours</h2>
            <p>Mon–Sat, 10am–6pm</p>
          </div>
          <div>
            <h2>Follow Along</h2>
            <p>Instagram · Facebook · Pinterest</p>
          </div>
        </div>
      </div>
    </div>
  );
}
