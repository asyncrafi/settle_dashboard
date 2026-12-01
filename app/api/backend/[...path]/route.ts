import { NextRequest, NextResponse } from 'next/server';

const getBackendUrl = () => {
  return process.env.INTERNAL_BACKEND_URL || 'http://web:8000';
};

async function handler(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const backend = getBackendUrl();
  const search = request.nextUrl.search;
  const joinedPath = path.join('/');
  // ensure trailing slash for Django REST framework endpoints
  const url = `${backend}/api/v1/${joinedPath}${joinedPath.endsWith('/') ? '' : '/'}${search}`;

  const headers: Record<string, string> = {
    'Accept': 'application/json',
  };

  const contentType = request.headers.get('content-type');
  if (contentType) {
    headers['Content-Type'] = contentType;
  }

  let body: string | undefined = undefined;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    try {
      body = await request.text();
    } catch {
      // no body
    }
  }

  try {
    const res = await fetch(url, {
      method: request.method,
      headers,
      body,
      cache: 'no-store',
    });

    const data = await res.text();
    return new NextResponse(data, {
      status: res.status,
      headers: {
        'Content-Type': res.headers.get('content-type') || 'application/json',
      },
    });
  } catch (error: any) {
    console.error(`Proxy error to ${url}:`, error);
    return NextResponse.json(
      { error: 'Failed to communicate with backend', details: error?.message },
      { status: 502 }
    );
  }
}

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const PUT = handler;
export const DELETE = handler;
