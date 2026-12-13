import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSGV } from '../context/SGVContext';
import TarjetaConjunto from '../components/TarjetaConjunto';

const OCASIONES = ['Casual', 'Universidad', 'Trabajo', 'Salida', 'Fiesta', 'Formal', 'Deporte'];
const ESTILOS = ['Gótico', 'Y2K', 'Minimalista', 'Streetwear', 'Vintage', 'Cottagecore', 'Clásico'];

// Tipos que se pueden repetir en un mismo conjunto
const TIPOS_REPETIBLES = ['Accesorio'];

// Compara las prendas de dos en dos. Si encuentra dos del mismo tipo
// (y ese tipo no es repetible), devuelve el texto del error. Si no, devuelve ''.
function buscarRepetido(elegidas) {
  for (let i = 0; i < elegidas.length; i++) {
    for (let j = i + 1; j < elegidas.length; j++) {
      const mismoTipo = elegidas[i].tipo === elegidas[j].tipo;
      const repetible = TIPOS_REPETIBLES.includes(elegidas[i].tipo);

      if (mismoTipo && repetible === false) {
        return (
          'No puedes usar dos prendas del tipo "' + elegidas[i].tipo +
          '" en un conjunto (' + elegidas[i].nombre + ' y ' + elegidas[j].nombre + ').'
        );
      }
    }
  }
  return '';
}

export default function Conjuntos() {
  const { prendas, conjuntos, setConjuntos, alternarFavorito } = useSGV();

  const [nombre, setNombre] = useState('');
  const [ocasion, setOcasion] = useState(OCASIONES[0]);
  const [estilo, setEstilo] = useState('');
  const [seleccionadas, setSeleccionadas] = useState([]);
  const [error, setError] = useState('');

  // Marca o desmarca una prenda del conjunto que se está armando
  const alternarPrenda = (id) => {
    if (seleccionadas.includes(id)) {
      setSeleccionadas(seleccionadas.filter((x) => x !== id));
    } else {
      setSeleccionadas(seleccionadas.concat([id]));
    }
  };

  const guardar = (e) => {
    e.preventDefault();

    if (seleccionadas.length < 2) {
      setError('Elige al menos 2 prendas para armar un conjunto.');
      return;
    }

    const elegidas = prendas.filter((p) => seleccionadas.includes(p.id));
    const textoError = buscarRepetido(elegidas);
    if (textoError !== '') {
      setError(textoError);
      return;
    }

    const nuevoConjunto = {
      id: Date.now(),
      nombre: nombre,
      ocasion: ocasion,
      estilo: estilo,
      prendas: seleccionadas,
      descartado: false,
      completo: true,
      faltantes: [],
      favorito: false,
    };
    setConjuntos(conjuntos.concat([nuevoConjunto]));

    // Se limpia el formulario
    setNombre('');
    setOcasion(OCASIONES[0]);
    setEstilo('');
    setSeleccionadas([]);
    setError('');
  };

  const alternarDescartado = (id) => {
    const conjuntosNuevos = conjuntos.map((c) => {
      if (c.id === id) {
        return {
          id: c.id,
          nombre: c.nombre,
          ocasion: c.ocasion,
          estilo: c.estilo,
          prendas: c.prendas,
          completo: c.completo,
          faltantes: c.faltantes,
          favorito: c.favorito,
          descartado: !c.descartado,
        };
      }
      return c;
    });
    setConjuntos(conjuntosNuevos);
  };

  const eliminarConjunto = (conjunto) => {
    const seguro = window.confirm('¿Eliminar el conjunto "' + conjunto.nombre + '"?');
    if (seguro) {
      setConjuntos(conjuntos.filter((c) => c.id !== conjunto.id));
    }
  };

  // Formulario: solo aparece si ya hay prendas registradas
  let bloqueFormulario = (
    <p className="vacio">
      Primero registra algunas prendas en <Link to="/">Prendas</Link> para poder armar conjuntos.
    </p>
  );

  if (prendas.length > 0) {
    bloqueFormulario = (
      <form className="formulario" onSubmit={guardar} autoComplete="off">
        <label>
          Nombre del conjunto
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} required />
        </label>
        <label>
          Ocasión
          <select value={ocasion} onChange={(e) => setOcasion(e.target.value)}>
            {OCASIONES.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label>
          Estilo
          <input
            list="estilos"
            value={estilo}
            onChange={(e) => setEstilo(e.target.value)}
            placeholder="Elige o escribe uno"
            required
          />
          <datalist id="estilos">
            {ESTILOS.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
        </label>

        <fieldset className="selector-prendas">
          <legend>Prendas del conjunto ({seleccionadas.length} elegidas)</legend>
          {prendas.map((p) => (
            <label key={p.id} className="opcion-prenda">
              <input
                type="checkbox"
                checked={seleccionadas.includes(p.id)}
                onChange={() => alternarPrenda(p.id)}
              />
              {p.nombre} <small>({p.tipo})</small>
            </label>
          ))}
        </fieldset>

        <p className="error">{error}</p>
        <button className="btn" type="submit">Guardar conjunto</button>
      </form>
    );
  }

  // Lista de conjuntos: si no hay ninguno, se muestra un mensaje
  let bloqueLista = <p className="vacio">Todavía no armaste ningún conjunto.</p>;

  if (conjuntos.length > 0) {
    bloqueLista = (
      <section className="grilla">
        {conjuntos.map((c) => (
          <TarjetaConjunto
            key={c.id}
            conjunto={c}
            prendas={prendas}
            alFavorito={() => alternarFavorito(c.id)}
            alDescartar={() => alternarDescartado(c.id)}
            alEliminar={() => eliminarConjunto(c)}
          />
        ))}
      </section>
    );
  }

  return (
    <main className="pagina">
      <h1>Armado de Conjuntos</h1>
      {bloqueFormulario}
      {bloqueLista}
    </main>
  );
}