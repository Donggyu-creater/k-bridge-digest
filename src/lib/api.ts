import { auth } from './firebase';

export async function apiFetch<T = any>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && options.body && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }
  const currentUser = auth.currentUser;
  if (currentUser) {
    try {
      const token = await currentUser.getIdToken();
      headers.set('Authorization', `Bearer ${token}`);
    } catch {
      // Proceed unauthenticated if token fetch fails
    }
  }

  const resp = await fetch(url, { ...options, headers });
  const contentType = resp.headers.get('content-type') || '';
  if (!resp.ok) {
    let message = `요청 처리 중 오류가 발생했습니다 (HTTP ${resp.status})`;
    if (contentType.includes('application/json')) {
      const data = await resp.json().catch(() => ({}));
      if (data?.error) message = data.error;
    }
    throw new Error(message);
  }
  if (contentType.includes('application/json')) {
    return resp.json();
  }
  return (await resp.text()) as unknown as T;
}

export async function downloadProCsv(): Promise<void> {
  const currentUser = auth.currentUser;
  const headers = new Headers();
  if (currentUser) {
    const token = await currentUser.getIdToken();
    headers.set('Authorization', `Bearer ${token}`);
  }
  const resp = await fetch('/api/opportunities/export/csv', { headers });
  if (!resp.ok) {
    const err = await resp.json().catch(() => ({}));
    throw new Error(err?.error || 'CSV 내보내기에 실패했습니다.');
  }
  const blob = await resp.blob();
  const objectUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = objectUrl;
  a.download = 'k-bridge-digest-opportunities.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(objectUrl);
}
