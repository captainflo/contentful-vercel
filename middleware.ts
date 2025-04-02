// middleware.ts
import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Bypass middleware for Contentful or other public routes
  if (pathname.startsWith('/api/contentful') || pathname.includes('/_next')) {
    return NextResponse.next()
  }

  // ... your auth logic here
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}