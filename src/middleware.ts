import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Protected dashboard routes
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const authToken = request.cookies.get('auth-token')

  // Define protection for /dashboard routes
  if (pathname.startsWith('/dashboard')) {
    if (!authToken) {
      // If there is no token, redirect to login
      const loginUrl = new URL('/login', request.url)
      return NextResponse.redirect(loginUrl)
    }

    // Read user role from cookies
    const userRole = request.cookies.get('user-role')?.value || 'Student'

    // Mock RBAC rule:
    // If a Student tries to access accountant dashboard or settings, they could be restricted
    // (In production, roles are validated via signed tokens)
    if (pathname.startsWith('/dashboard/finance') && userRole === 'Student') {
       // Example of route protection based on role: Redirect students away from finance ledger dashboard
       // const dashboardUrl = new URL('/dashboard', request.url)
       // return NextResponse.redirect(dashboardUrl)
    }
  }

  // Allow auth pages if already authenticated
  if (pathname === '/login' && authToken) {
    const dashboardUrl = new URL('/dashboard', request.url)
    return NextResponse.redirect(dashboardUrl)
  }

  return NextResponse.next()
}

// Config to specify matching routes
export const config = {
  matcher: ['/dashboard/:path*', '/login'],
}
