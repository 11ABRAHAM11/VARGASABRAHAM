export default function TarjetaConjunto({ conjunto, prendas, alFavorito, alDescartar, alEliminar }) {

  const prendasDelConjunto = prendas.filter((p) => conjunto.prendas.includes(p.id));

  let clase = 'tarjeta';
  let estrella = '☆';
  let tituloEstrella = 'Marcar como favorito';
  let textoDescartar = 'Descartar';
  let etiquetaNoCompleta = null;
  let etiquetaDescartado = null;
  let textoFaltantes = '';

  if (conjunto.favorito) {
    estrella = '★';
    tituloEstrella = 'Quitar de favoritos';
  }

  if (conjunto.descartado) {
    clase = 'tarjeta descartado';
    textoDescartar = 'Restaurar';
    etiquetaDescartado = <span className="etiqueta">Descartado</span>;
  }

  if (!conjunto.completo) {
    etiquetaNoCompleta = <span className="etiqueta etiqueta-alerta">No completa</span>;

    textoFaltantes = 'Falta: ' + conjunto.faltantes.join(', ');
  }

  return (
    <article className={clase}>
      <div className="tarjeta-cuerpo">
        <div className="titulo-fila">
          <h3>{conjunto.nombre}</h3>
          <button className="estrella" onClick={alFavorito} title={tituloEstrella}>
            {estrella}
          </button>
        </div>
        <p>{conjunto.ocasion} · {conjunto.estilo}</p>

        <div className="etiquetas">
          {etiquetaNoCompleta}
          {etiquetaDescartado}
        </div>

        <p className="faltantes">{textoFaltantes}</p>

        <ul className="miniaturas">
          {prendasDelConjunto.map((p) => {
            let foto = <div className="miniatura sin-imagen" />;
            if (p.imagen) {
              foto = <img src={p.imagen} alt={p.nombre} className="miniatura" />;
            }
            return (
              <li key={p.id}>
                {foto}
                <span>{p.nombre}</span>
              </li>
            );
          })}
        </ul>

        <div className="acciones">
          <button className="btn btn-suave" onClick={alDescartar}>
            {textoDescartar}
          </button>
          <button className="btn btn-peligro" onClick={alEliminar}>
            Eliminar
          </button>
        </div>
      </div>
    </article>
  );
}