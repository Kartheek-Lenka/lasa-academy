import { NextResponse } from 'next/server';
import { z } from 'zod';

const querySchema = z.object({
  verbose: z.enum(['0', '1']).default('0'),
});

export function GET(request: Request) {
  const searchParams = Object.fromEntries(new URL(request.url).searchParams);
  const parsed = querySchema.safeParse(searchParams);

  if (!parsed.success) {
    return NextResponse.json({ status: 'error', issues: parsed.error.flatten() }, { status: 400 });
  }

  const body = {
    status: 'ok',
    service: 'lasa-academy',
    locale: 'en',
    mode: 'local-demo',
  };

  return NextResponse.json(parsed.data.verbose === '1' ? body : { status: body.status });
}
