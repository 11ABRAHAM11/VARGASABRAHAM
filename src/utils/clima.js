// Ciudad para consultar el clima (cámbiala si quieres otra)
export const CIUDAD = { nombre: 'La Paz', latitud: -16.49, longitud: -68.12 };

export async function obtenerTemperatura() {
  const url =
    'https://api.open-meteo.com/v1/forecast?latitude=' + CIUDAD.latitud +
    '&longitude=' + CIUDAD.longitud +
    '&current=temperature_2m';

  const respuesta = await fetch(url);
  const datos = await respuesta.json();

  return Math.round(datos.current.temperature_2m);
}

export function abrigoObjetivo(temperatura) {
  let nivel = 5;
  if (temperatura >= 24) {
    nivel = 1;
  } else if (temperatura >= 18) {
    nivel = 2;
  } else if (temperatura >= 12) {
    nivel = 3;
  } else if (temperatura >= 6) {
    nivel = 4;
  }
  return nivel;
}