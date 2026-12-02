// Preview-only stand-in for next/server: the API route handlers only need NextResponse.json.
export const NextResponse = {
  json(body, init = {}) {
    return new Response(JSON.stringify(body), {
      status: init.status || 200,
      headers: { 'content-type': 'application/json' },
    })
  },
}
