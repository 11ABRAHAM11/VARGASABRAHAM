import { useState } from 'react';
import { useSGV } from '../context/SGVContext';
import TarjetaPrenda from '../components/TarjetaPrenda';
import { reducirImagen } from '../utils/imagen';

const TIPOS = ['Polera', 'Chompa', 'Pantalon', 'Falda', 'Vestido', 'Chamarra', 'Zapatos', 'Accesorio'];
const TEMPORADAS = ['Verano', 'Otoño', 'Invierno', 'Primavera', 'Todo el año'];

export default function Prendas() {
  const { prendas, agregarPrenda, editarPrenda, eliminarPrenda } = useSGV();

  const [nombre, setNombre] = useState('');
  const [tipo, setTipo] = useState(TIPOS[0]);
  const [color, setColor] = useState('');
  const [temporada, setTemporada] = useState(TEMPORADAS[0]);
  const [abrigo, setAbrigo] = useState('1');
  const [imagen, setImagen] = useState('');
  const [numeroForm, setNumeroForm] = useState(0);

  const [editandoId, setEditandoId] = useState(null);

  const [filtroTexto, setFiltroTexto] = useState('');
  const [filtroTipo, setFiltroTipo] = useState('');
  const [filtroColor, setFiltroColor] = useState('');
  const [filtroTemporada, setFiltroTemporada] = useState('');
  const [filtroAbrigo, setFiltroAbrigo] = useState('');

  const elegirImagen = (e) => {
    const archivo = e.target.files[0];
    if (archivo) {
      reducirImagen(archivo, (url) => {
        setImagen(url);
      });
    }
  };

  const limpiarFormulario = () => {
    setEditandoId(null);
    setNombre('');
    setTipo(TIPOS[0]);
    setColor('');
    setTemporada(TEMPORADAS[0]);
    setAbrigo('1');
    setImagen('');
    setNumeroForm(numeroForm + 1);
  };

  const guardar = (e) => {
    e.preventDefault();

    const prenda = {
      nombre: nombre,
      tipo: tipo,
      color: color,
      temporada: temporada,
      abrigo: abrigo,
      imagen: imagen,
    };

    if (editandoId === null) {
      agregarPrenda(prenda);
    } else {
      editarPrenda(editandoId, prenda);
    }

    limpiarFormulario();
  };

  const empezarEdicion = (prenda) => {
    setEditandoId(prenda.id);
    setNombre(prenda.nombre);
    setTipo(prenda.tipo);
    setColor(prenda.color);
    setTemporada(prenda.temporada);
    setAbrigo(prenda.abrigo);
    setImagen(prenda.imagen);
    setNumeroForm(numeroForm + 1);

    window.scrollTo(0, 0);
  };

  const pedirEliminar = (prenda) => {
    const seguro = window.confirm('¿Dar de baja "' + prenda.nombre + '"?');
    if (seguro) {
      if (prenda.id === editandoId) {
        limpiarFormulario();
      }
      eliminarPrenda(prenda.id);
    }
  };

  const limpiarFiltros = () => {
    setFiltroTexto('');
    setFiltroTipo('');
    setFiltroColor('');
    setFiltroTemporada('');
    setFiltroAbrigo('');
  };

  const colores = [];
  for (let i = 0; i < prendas.length; i++) {
    const nombreColor = prendas[i].color.trim();
    let yaEsta = false;

    for (let j = 0; j < colores.length; j++) {
      if (colores[j].toLowerCase() === nombreColor.toLowerCase()) {
        yaEsta = true;
      }
    }

    if (nombreColor !== '' && yaEsta === false) {
      colores.push(nombreColor);
    }
  }
  colores.sort();

  const prendasFiltradas = [];
  const texto = filtroTexto.trim().toLowerCase();

  for (let i = 0; i < prendas.length; i++) {
    const p = prendas[i];
    let coincide = true;

    if (texto !== '' && p.nombre.toLowerCase().includes(texto) === false) {
      coincide = false;
    }
    if (filtroTipo !== '' && p.tipo !== filtroTipo) {
      coincide = false;
    }
    if (filtroColor !== '' && p.color.trim().toLowerCase() !== filtroColor.toLowerCase()) {
      coincide = false;
    }
    if (filtroTemporada !== '' && p.temporada !== filtroTemporada) {
      coincide = false;
    }
    if (filtroAbrigo !== '' && p.abrigo !== filtroAbrigo) {
      coincide = false;
    }

    if (coincide) {
      prendasFiltradas.push(p);
    }
  }

  let hayFiltros = false;
  if (filtroTexto !== '' || filtroTipo !== '' || filtroColor !== '' || filtroTemporada !== '' || filtroAbrigo !== '') {
    hayFiltros = true;
  }

  let claseFormulario = 'formulario';
  let textoBoton = 'Agregar prenda';
  let textoImagen = 'Imagen';
  let avisoEdicion = null;
  let botonCancelar = null;

  if (editandoId !== null) {
    claseFormulario = 'formulario editando';
    textoBoton = 'Guardar cambios';
    avisoEdicion = <p className="aviso-edicion">Estás editando una prenda.</p>;
    botonCancelar = (
      <button className="btn btn-suave" type="button" onClick={limpiarFormulario}>
        Cancelar
      </button>
    );
    if (imagen) {
      textoImagen = 'Imagen (elige otra para cambiarla)';
    }
  }

  let bloqueLista = <p className="vacio">Todavía no registraste ninguna prenda.</p>;

  if (prendas.length > 0) {
    let botonLimpiar = null;
    if (hayFiltros) {
      botonLimpiar = (
        <button className="btn btn-suave" type="button" onClick={limpiarFiltros}>
          Limpiar filtros
        </button>
      );
    }

    let resultados = <p className="vacio">Ninguna prenda coincide con esos filtros.</p>;
    if (prendasFiltradas.length > 0) {
      resultados = (
        <section className="grilla">
          {prendasFiltradas.map((p) => (
            <TarjetaPrenda
              key={p.id}
              prenda={p}
              editando={p.id === editandoId}
              alEditar={() => empezarEdicion(p)}
              alEliminar={() => pedirEliminar(p)}
            />
          ))}
        </section>
      );
    }

    bloqueLista = (
      <div>
        <div className="filtros">
          <label>
            Buscar por nombre
            <input
              value={filtroTexto}
              onChange={(e) => setFiltroTexto(e.target.value)}
              placeholder="Ej: jean"
              autoComplete="off"
            />
          </label>
          <label>
            Tipo
            <select value={filtroTipo} onChange={(e) => setFiltroTipo(e.target.value)}>
              <option value="">Todos</option>
              {TIPOS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label>
            Color
            <select value={filtroColor} onChange={(e) => setFiltroColor(e.target.value)}>
              <option value="">Todos</option>
              {colores.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Temporada
            <select value={filtroTemporada} onChange={(e) => setFiltroTemporada(e.target.value)}>
              <option value="">Todas</option>
              {TEMPORADAS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label>
            Abrigo
            <select value={filtroAbrigo} onChange={(e) => setFiltroAbrigo(e.target.value)}>
              <option value="">Todos</option>
              <option value="1">1 - Muy liviana</option>
              <option value="2">2 - Liviana</option>
              <option value="3">3 - Media</option>
              <option value="4">4 - Abrigadora</option>
              <option value="5">5 - Muy abrigadora</option>
            </select>
          </label>
          {botonLimpiar}
        </div>

        <p className="contador">
          Mostrando {prendasFiltradas.length} de {prendas.length} prendas
        </p>

        {resultados}
      </div>
    );
  }

  return (
    <main className="pagina">
      <h1>Gestión de Prendas</h1>

      <form className={claseFormulario} onSubmit={guardar} autoComplete="off">
        {avisoEdicion}
        <label>
          Nombre
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} required />
        </label>
        <label>
          Tipo
          <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
            {TIPOS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          Color
          <input value={color} onChange={(e) => setColor(e.target.value)} />
        </label>
        <label>
          Temporada
          <select value={temporada} onChange={(e) => setTemporada(e.target.value)}>
            {TEMPORADAS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          Nivel de abrigo
          <select value={abrigo} onChange={(e) => setAbrigo(e.target.value)}>
            <option value="1">1 - Muy liviana</option>
            <option value="2">2 - Liviana</option>
            <option value="3">3 - Media</option>
            <option value="4">4 - Abrigadora</option>
            <option value="5">5 - Muy abrigadora</option>
          </select>
        </label>
        <label>
          {textoImagen}
          <input key={numeroForm} type="file" accept="image/*" onChange={elegirImagen} />
        </label>
        <div className="acciones">
          <button className="btn" type="submit">{textoBoton}</button>
          {botonCancelar}
        </div>
      </form>

      {bloqueLista}
    </main>
  );
}