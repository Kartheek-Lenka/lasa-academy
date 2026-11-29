import type { Metadata } from 'next';
import { LoginForm } from '@/features/auth/LoginForm';

export const metadata: Metadata = {
  title: 'Log in or sign up',
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <LoginForm />;
}
