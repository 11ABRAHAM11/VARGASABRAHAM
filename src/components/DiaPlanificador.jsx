export default function DiaPlanificador({ nombre, esHoy, idAsignado, conjuntos, prendas, alCambiar }) {
  const asignado=conjuntos.find((c) => c.id === idAsignado);
  const disponibles = conjuntos.filter((c) => c.completo && !c.descartado);

  let clase = 'dia';
  let textoHoy = '';
  let valorSelect = '';
  let aviso = '';
  let detalle = null;

  if (esHoy) {
    clase = 'dia hoy';
    textoHoy = '(hoy)';
  }

  if (idAsignado && !asignado) {
    aviso = 'El conjunto asignado ya no existe. Elige otro.';
  }

  if (asignado) {
    if (!asignado.completo) {
      aviso = 'Conjunto incompleto, falta: ' + asignado.faltantes.join(', ') + '. Elige otro.';
    } else if (asignado.descartado) {
      aviso = 'Este conjunto fue descartado. Elige otro.';
    } else {
      valorSelect = asignado.id;
      const prendasDelConjunto = prendas.filter((p) => asignado.prendas.includes(p.id));
      detalle = (
        <div>
          <p className="detalle">{asignado.ocasion} · {asignado.estilo}</p>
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
        </div>
      );
    }
  }

  return (
    <article className={clase}>
      <h3>{nombre} <small>{textoHoy}</small></h3>

      <select value={valorSelect} onChange={(e) => alCambiar(e.target.value)}>
        <option value="">Sin asignar</option>
        {disponibles.map((c) => (
          <option key={c.id} value={c.id}>{c.nombre}</option>
        ))}
      </select>

      <p className="faltantes">{aviso}</p>
      {detalle}
    </article>
  );
}