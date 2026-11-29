import {NextResponse, type NextRequest} from 'next/server'

const localizedPrefixes = new Set(['ru', 'uk'])

export function middleware(request: NextRequest) {
  const {pathname} = request.nextUrl
  const firstSegment = pathname.split('/')[1]

  // /en/... is never a public URL: English lives at the root.
  if (firstSegment === 'en') {
    const url = request.nextUrl.clone()
    url.pathname = pathname.replace(/^\/en(?=\/|$)/, '') || '/'
    return NextResponse.redirect(url)
  }

  // /ru/... and /uk/... already match the [locale] route.
  if (localizedPrefixes.has(firstSegment)) {
    return NextResponse.next()
  }

  // Everything else is served by the English branch internally.
  const url = request.nextUrl.clone()
  url.pathname = `/en${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|assets|download|robots.txt|sitemap.xml|last-updated.json).*)',
  ],
}
