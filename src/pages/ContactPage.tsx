import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { useEntrance } from '@/lib/gsap';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const ref = useEntrance<HTMLDivElement>();

  function preview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!String(form.get('name')).trim() || String(form.get('message')).trim().length < 8) {
      setError('Enter your name and a message of at least eight characters.');
      return;
    }
    setError('');
    setSubmitted(true);
  }

  return (
    <section className="wrap section contact">
      <div ref={ref}>
        <h1>Get in touch</h1>
        <p>Have a question about a formula, a refill or a wholesale order? Choose a topic and tell us what you need.</p>
        <Link className="text-link" to="/about#ritual">How to use the tablets <ArrowUpRight size={17} /></Link>
        <Link className="text-link" to="/#ingredients">Browse ingredients <ArrowUpRight size={17} /></Link>
      </div>
      {submitted ? (
        <div className="empty" role="status">
          <Check size={30} />
          <h2>Preview complete</h2>
          <p>Your message passed validation. This preview doesn’t send or store messages.</p>
          <button className="btn" onClick={() => setSubmitted(false)}>Write another message</button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={preview}>
          <label>Full name<input name="name" autoComplete="name" placeholder="Your name" required /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
          <label>Topic
            <select name="topic">
              <option>Product question</option>
              <option>Order &amp; delivery</option>
              <option>Combo &amp; refill plans</option>
              <option>Wholesale / partnership</option>
            </select>
          </label>
          <label>Message<textarea name="message" rows={4} minLength={8} required placeholder="How can we help?" /></label>
          {error && <p role="alert">{error}</p>}
          <button className="btn">Preview message</button>
          <small>This form is a preview. No message will be sent.</small>
        </form>
      )}
    </section>
  );
}
