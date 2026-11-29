import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';

const credentialsSchema = z.object({
  email: z.string().email(),
  otp: z.string().regex(/^\d{6}$/),
  name: z.string().min(2).optional(),
});

/**
 * Auth.js v5 with a local demo credentials provider. No external OTP service is
 * contacted: the demo code is 123456 (override with DEMO_OTP). Replace this
 * provider with MSG91 verification and the Drizzle adapter before production.
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  secret: process.env.AUTH_SECRET ?? 'lasa-local-demo-secret-change-before-production',
  session: { strategy: 'jwt' },
  providers: [
    Credentials({
      name: 'Demo OTP',
      credentials: {
        email: { label: 'Email address', type: 'email' },
        otp: { label: 'Six-digit demo code', type: 'text' },
        name: { label: 'Name', type: 'text' },
      },
      async authorize(raw) {
        const parsed = credentialsSchema.safeParse(raw);
        if (!parsed.success) return null;
        const expected = process.env.DEMO_OTP ?? '123456';
        if (parsed.data.otp !== expected) return null;

        return {
          id: parsed.data.email,
          email: parsed.data.email,
          name: parsed.data.name ?? parsed.data.email.split('@')[0] ?? 'Student',
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user?.name) token.name = user.name;
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.name) session.user.name = token.name;
      return session;
    },
  },
});
