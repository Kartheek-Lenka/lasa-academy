'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/Toast';

const inputClass =
  'mt-2 min-h-11 w-full rounded-[var(--radius-control)] border border-control-border bg-bg-elev px-4 text-small text-ink';

export function ContactForm() {
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    toast('Demo message saved locally. No email was sent.', 'success');
    setName('');
    setEmail('');
    setMessage('');
  }

  return (
    <form onSubmit={handleSubmit} className="surface max-w-xl space-y-5 p-6 md:p-8">
      <div>
        <label htmlFor="contact-name" className="text-small font-medium">
          Name
        </label>
        <input
          id="contact-name"
          required
          minLength={2}
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="text-small font-medium">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="text-small font-medium">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          minLength={10}
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={`${inputClass} min-h-32 py-3`}
        />
      </div>
      <Button type="submit">Send demo message</Button>
    </form>
  );
}
