export async function GET(request) {
  setTimeout(() => {
    process.exit(1);
  }, 5000);

  return new Response(JSON.stringify({ message: 'Crashing the server in 1s...' }), {
    status: 500,
    headers: { 'Content-Type': 'application/json' },
  });
}
