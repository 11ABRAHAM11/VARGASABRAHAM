import { Link } from 'react-router-dom';
import { useSGV } from '../context/SGVContext';
import DiaPlanificador from '../components/DiaPlanificador';

const DIAS = [
  { clave: 'lunes', nombre: 'Lunes' },
  { clave: 'martes', nombre: 'Martes' },
  { clave: 'miercoles', nombre: 'Miércoles' },
  { clave: 'jueves', nombre: 'Jueves' },
  { clave: 'viernes', nombre: 'Viernes' },
  { clave: 'sabado', nombre: 'Sábado' },
  { clave: 'domingo', nombre: 'Domingo' },
];

export default function Planificador() {
  const { prendas, conjuntos, planificador, setPlanificador } = useSGV();

  const asignar = (clave, valor) => {
    const nuevo = {};
    for (let i = 0; i < DIAS.length; i++) {
      const dia = DIAS[i].clave;
      nuevo[dia] = planificador[dia];
    }

    if (valor === '') {
      nuevo[clave] = null;
    } else {
      nuevo[clave] = Number(valor);
    }

    setPlanificador(nuevo);
  };

  if (conjuntos.length === 0) {
    return (
      <main className="pagina">
        <h1>Planificador Semanal</h1>
        <p className="vacio">
          Primero arma algunos conjuntos en <Link to="/conjuntos">Conjuntos</Link>.
        </p>
      </main>
    );
  }

  return (
    <main className="pagina">
      <h1>Planificador Semanal</h1>

      <section className="semana">
        {DIAS.map((dia) => (
          <DiaPlanificador
            key={dia.clave}
            nombre={dia.nombre}
            esHoy={false}
            idAsignado={planificador[dia.clave]}
            conjuntos={conjuntos}
            prendas={prendas}
            alCambiar={(valor) => asignar(dia.clave, valor)}
          />
        ))}
      </section>
    </main>
  );
}