import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // 1. Send credentials to your Backend
    const backendRes = await fetch(`${process.env.BACKEND_API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await backendRes.json();

    if (!backendRes.ok) {
      return NextResponse.json(
        { error: data.error || 'Login failed' },
        { status: backendRes.status }
      );
    }

    // 2. Create the Response
    const response = NextResponse.json({
      success: true,
      user: data.user, // Send user info (role, name) to the frontend
    });

    // 3. Set the Secure Cookie (The "Professional" Part)
    // The browser cannot read this cookie, blocking XSS attacks.
    const cookieStore = await cookies();
    cookieStore.set('token', data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24, // 1 day
      path: '/',
    });

    // 4. Also store the Role in a cookie (readable) for middleware redirecting
    cookieStore.set('user_role', data.user.role, {
      httpOnly: false, // Javascript can read this to know where to redirect
      secure: process.env.NODE_ENV === 'production',
      path: '/',
    });

    return response;

  } catch (error) {
    console.error('Login Route Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}