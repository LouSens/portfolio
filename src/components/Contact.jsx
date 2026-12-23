import React, { useEffect, useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import ResumeButton from './ResumeButton';

const WORKER = import.meta.env?.VITE_CLOUDFLARE_WORKER_URL || 'https://portfolio-inquiries.davidk-academic.workers.dev';
const FORM_KEY = import.meta.env?.VITE_WEB3FORMS_ACCESS_KEY || null;

const post = (url, body) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) });

/* Both places get the message: the counter on Cloudflare and the mail service. It counts as sent when the mail service
   took it; without a mail key, when the counter did. */
async function send({ name, email, message }) {
  const id = `INQ-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const date = new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });
  const record = { id, timestamp: new Date().toISOString(), formattedDate: date, name, email, objective: 'General Inquiry', scope: message, opportunityType: 'Not specified' };
  let number = '';
  const counted = await post(WORKER, record).then(async (r) => {
    number = (await r.json()).count || '';
    return r.ok;
  }).catch(() => false);
  if (!FORM_KEY) return counted;
  return post('https://api.web3forms.com/submit', {
    access_key: FORM_KEY,
    subject: `[${id}] New message from ${name}`,
    from_name: `${name} (Portfolio Contact Form)`,
    replyto: email,
    name,
    email,
    reference_id: id,
    submission_number: `#${number}`,
    submission_time: date,
    message,
  }).then((r) => r.ok).catch(() => false);
}

export default function Contact() {
  const [state, setState] = useState('');
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(t);
  }, [copied]);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
    setState('sending');
    const ok = await send(data);
    setState(ok ? 'sent' : 'failed');
    if (ok) form.reset();
  };

  return (
    <footer id="contact">
      <div className="wrap top">
        <div>
          <h2>Have a project or an internship?</h2>
          <p>Send me a message, or see more of my work.</p>
          <div className="mail">
            <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>
            <button type="button" className="link" onClick={() => navigator.clipboard.writeText(PERSONAL_INFO.email).then(() => setCopied(true))}>{copied ? 'Copied' : 'Copy'}</button>
          </div>
          <div className="act">
            <a className="btn pale" href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <a className="btn pale" href={PERSONAL_INFO.github} target="_blank" rel="noopener">GitHub</a>
            <ResumeButton />
          </div>
        </div>
        <form id="contact-form" onSubmit={submit}>
          <label>Name<input name="name" autoComplete="name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label className="wide">Message<textarea name="message" rows={4} required /></label>
          <button type="submit" className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send message'}</button>
          <p role="status">
            {state === 'sent' && 'Sent. I will answer by email.'}
            {state === 'failed' && <>The message did not go through. Please write to <a className="link" href={`mailto:${PERSONAL_INFO.email}`}>my email</a> instead.</>}
          </p>
        </form>
      </div>
      <div className="name" aria-hidden="true">David Kurniawan</div>
    </footer>
  );
}
