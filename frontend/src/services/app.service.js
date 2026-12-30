export async function fetchApps(signal) {
  const response = await fetch('/api/apps', { signal });
  if (!response.ok) throw new Error('Failed to fetch applications');
  return response.json();
}
