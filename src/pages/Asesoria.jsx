import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSGV } from '../context/SGVContext';
import { CIUDAD, obtenerTemperatura, abrigoObjetivo } from '../utils/clima';

export default function Asesoria() {
  const { prendas, conjuntos } = useSGV();

  const [temperatura, setTemperatura] = useState(null);
  const [errorClima, setErrorClima] = useState(false);
  const [estilo, setEstilo] = useState('');
  const [propuesta, setPropuesta] = useState(null);

  useEffect(() => {
    obtenerTemperatura()
      .then((t) => {
        setTemperatura(t);
      })
      .catch(() => {
        setErrorClima(true);
      });
  }, []);

  const disponibles = conjuntos.filter((c) => c.completo && !c.descartado);

  const proponer = (e) => {
    e.preventDefault();
    const objetivo = abrigoObjetivo(temperatura);

    let mejor = null;
    let mejorAbrigo = 0;
    let mejorDiferencia = 100;
    let mejorEsDelEstilo = false;

    for (let i = 0; i < disponibles.length; i++) {
      const c = disponibles[i];

      let suma = 0;
      let cantidad = 0;
      for (let j = 0; j < prendas.length; j++) {
        if (c.prendas.includes(prendas[j].id)) {
          suma = suma + Number(prendas[j].abrigo);
          cantidad = cantidad + 1;
        }
      }
      const abrigo = suma / cantidad;

      const diferencia = Math.abs(abrigo - objetivo);
      const delEstilo = c.estilo.trim().toLowerCase() === estilo.trim().toLowerCase();

      let esMejor = false;
      if (mejor === null) {
        esMejor = true;
      } else if (delEstilo && mejorEsDelEstilo === false) {
        esMejor = true;
      } else if (delEstilo === mejorEsDelEstilo && diferencia < mejorDiferencia) {
        esMejor = true;
      }

      if (esMejor) {
        mejor = c;
        mejorAbrigo = abrigo;
        mejorDiferencia = diferencia;
        mejorEsDelEstilo = delEstilo;
      }
    }

    setPropuesta({
      conjunto: mejor,
      abrigo: mejorAbrigo,
      objetivo: objetivo,
      delEstilo: mejorEsDelEstilo,
    });
  };

  if (disponibles.length === 0) {
    return (
      <main className="pagina">
        <h1>Asesoría Interactiva</h1>
        <p className="vacio">
          Necesitas al menos un conjunto completo en <Link to="/conjuntos">Conjuntos</Link>.
        </p>
      </main>
    );
  }

  let textoClima = 'Consultando el clima de ' + CIUDAD.nombre + '...';
  if (temperatura !== null) {
    textoClima = 'Ahora hay ' + temperatura + '°C en ' + CIUDAD.nombre;
  }
  if (errorClima) {
    textoClima = 'No se pudo obtener el clima. Revisa tu conexión a internet.';
  }

  let bloquePropuesta = null;
  if (propuesta) {
    const prendasDelConjunto = prendas.filter((p) => propuesta.conjunto.prendas.includes(p.id));

    let aviso = '';
    if (propuesta.delEstilo === false) {
      aviso = 'No tienes un conjunto de ese estilo; este es el que mejor va con el clima.';
    }

    bloquePropuesta = (
      <article className="propuesta">
        <h2>Te propongo: {propuesta.conjunto.nombre}</h2>
        <p className="detalle">{propuesta.conjunto.ocasion} · {propuesta.conjunto.estilo}</p>
        <p className="aviso">{aviso}</p>
        <p>
          Abrigo del conjunto: {propuesta.abrigo.toFixed(1)}/5. Recomendado para hoy: {propuesta.objetivo}/5.
        </p>
        <ul>
          {prendasDelConjunto.map((p) => (
            <li key={p.id}>{p.nombre}</li>
          ))}
        </ul>
      </article>
    );
  }

  return (
    <main className="pagina">
      <h1>Asesoría Interactiva</h1>

      <div className="clima">
        <p>{textoClima}</p>
      </div>

      <form className="formulario" onSubmit={proponer}>
        <label>
          ¿Qué estilo o vibra quieres proyectar hoy?
          <input
            value={estilo}
            onChange={(e) => setEstilo(e.target.value)}
            placeholder="Ej: Gótico"
            required
          />
        </label>
        <button className="btn" type="submit" disabled={temperatura === null}>
          Proponer conjunto
        </button>
      </form>

      {bloquePropuesta}
    </main>
  );
}