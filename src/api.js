const API_URL = import.meta.env.VITE_API_URL || '/api';

export async function saveResponse(name, answer) {
  const response = await fetch(`${API_URL}/responses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, answer }),
  });

  if (!response.ok) throw new Error('Could not save response');
  return response.json();
}
