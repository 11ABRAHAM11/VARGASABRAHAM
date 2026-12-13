export default function TarjetaPrenda({ prenda, editando, alEditar, alEliminar }) {
  const nivel = Number(prenda.abrigo);

  let clase = 'tarjeta';
  if (editando) {
    clase = 'tarjeta editando';
  }

  let foto = <div className="tarjeta-img sin-imagen">Sin imagen</div>;
  if (prenda.imagen) {
    foto = <img src={prenda.imagen} alt={prenda.nombre} className="tarjeta-img" />;
  }

  let puntos = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= nivel) {
      puntos = puntos + '●';
    } else {
      puntos = puntos + '○';
    }
  }

  return (
    <article className={clase}>
      {foto}
      <div className="tarjeta-cuerpo">
        <h3>{prenda.nombre}</h3>
        <p>{prenda.tipo} · {prenda.color}</p>
        <p>{prenda.temporada}</p>
        <p className="abrigo" title={'Nivel de abrigo: ' + nivel + '/5'}>
          {puntos}
        </p>
        <div className="acciones">
          <button className="btn btn-suave" onClick={alEditar}>Editar</button>
          <button className="btn btn-peligro" onClick={alEliminar}>Dar de baja</button>
        </div>
      </div>
    </article>
  );
}