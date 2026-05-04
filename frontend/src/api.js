async function llamar(metodo, url, datos) {
  const opciones = {
    method: metodo,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' }
  };
  if (datos !== undefined) {
    opciones.body = JSON.stringify(datos);
  }

  const r = await fetch(url, opciones);
  let body = null;
  const tipo = r.headers.get('content-type') || '';
  if (tipo.includes('application/json')) {
    body = await r.json();
  } else if (r.status !== 204) {
    body = await r.text();
  }

  if (!r.ok) {
    const err = new Error(body?.error || `Error ${r.status}`);
    err.status = r.status;
    err.detalles = body?.detalles;
    throw err;
  }
  return body;
}

export default {
  get: (url) => llamar('GET', url),
  post: (url, datos) => llamar('POST', url, datos),
  put: (url, datos) => llamar('PUT', url, datos),
  del: (url) => llamar('DELETE', url)
};
