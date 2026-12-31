export async function request(path, signal, method = 'GET', data) {
  const base = import.meta.env.VITE_EMPLOYEE_API || '/employee-api';
  const response = await fetch(base + '/api/persons' + path, {
    method, signal,
    headers: data ? { 'Content-Type': 'application/json' } : undefined,
    body: data ? JSON.stringify(data) : undefined
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || body === null) {
    throw new Error(body?.error || 'The employee API is unavailable. Check the backend connection.');
  }
  return body;
}
