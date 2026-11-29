'use client';

import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/primitives/Container';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/Toast';

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    const result = await signIn('credentials', {
      email,
      name,
      otp,
      redirect: false,
    });
    setPending(false);
    if (result?.error) {
      setError('That code did not work. Use the demo code shown below.');
      return;
    }
    toast('Signed in to the local demo.', 'success');
    router.push('/onboarding');
  }

  return (
    <Container className="py-12">
      <Breadcrumbs items={[{ label: 'Login / Signup' }]} />
      <h1 className="text-hero mt-8">Log in or sign up</h1>
      <p className="text-body mt-4 text-ink-muted">
        New here? Enter a name and any email. Use the demo code <strong>123456</strong>. No SMS is
        sent.
      </p>

      <form onSubmit={handleSubmit} className="surface mt-8 max-w-lg space-y-5 p-6 md:p-8">
        <div>
          <label htmlFor="name" className="text-small font-medium">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            minLength={2}
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-2 min-h-11 w-full rounded-[var(--radius-control)] border border-control-border bg-bg-elev px-4 text-small text-ink"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-small font-medium">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 min-h-11 w-full rounded-[var(--radius-control)] border border-control-border bg-bg-elev px-4 text-small text-ink"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="otp" className="text-small font-medium">
            Six-digit demo code
          </label>
          <input
            id="otp"
            name="otp"
            inputMode="numeric"
            pattern="[0-9]{6}"
            required
            value={otp}
            onChange={(event) => setOtp(event.target.value)}
            className="mt-2 min-h-11 w-full rounded-[var(--radius-control)] border border-control-border bg-bg-elev px-4 font-mono text-small text-ink"
            placeholder="123456"
          />
        </div>
        {error && (
          <p role="alert" className="text-small text-danger">
            {error}
          </p>
        )}
        <Button type="submit" disabled={pending}>
          {pending ? 'Signing in…' : 'Continue'}
        </Button>
      </form>

      <p className="text-caption mt-6 text-ink-muted">
        Production replaces this with Auth.js v5 plus MSG91 OTP and the Drizzle adapter.
      </p>
    </Container>
  );
}
