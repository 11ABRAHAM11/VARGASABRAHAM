import { useSGV } from '../context/SGVContext';
// Importamos los componentes de Recharts
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell 
} from 'recharts';

// Colores para el gráfico de pastel
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#FF6B6B'];

function sumarEstilo(lista, estilo, cantidad) {
  const nombre = estilo.trim();
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].nombre.toLowerCase() === nombre.toLowerCase()) {
      lista[i].usos = lista[i].usos + cantidad;
      return;
    }
  }
  lista.push({ nombre: nombre, usos: cantidad });
}

// Componente de Gráfico de Barras
function GraficoBarras({ titulo, data }) {
  // Filtramos los que tienen 0 usos para que el gráfico se vea mejor
  const dataFiltrada = [...data].filter(d => d.usos > 0).sort((a, b) => b.usos - a.usos);

  if (dataFiltrada.length === 0) {
    return <p className="vacio">No hay datos suficientes para graficar {titulo.toLowerCase()}.</p>;
  }

  return (
    <section style={{ marginBottom: '40px', background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>{titulo}</h2>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={dataFiltrada} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="nombre" tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} />
            <Tooltip cursor={{ fill: '#f5f5f5' }} />
            <Legend />
            <Bar dataKey="usos" name="Cantidad de usos" fill="#2196F3" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

// 🥧 Componente de Gráfico de Pastel
function GraficoPastel({ titulo, data }) {
  const dataFiltrada = [...data].filter(d => d.usos > 0);

  if (dataFiltrada.length === 0) {
    return <p className="vacio">No hay datos suficientes para graficar {titulo.toLowerCase()}.</p>;
  }

  return (
    <section style={{ marginBottom: '40px', background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>{titulo}</h2>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie 
              data={dataFiltrada} 
              dataKey="usos" 
              nameKey="nombre" 
              cx="50%" 
              cy="50%" 
              outerRadius={100} 
              fill="#8884d8" 
              label={({name, percent}) => `${name} (${(percent * 100).toFixed(0)}%)`}
            >
              {dataFiltrada.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default function Estadisticas() {
  const { prendas, conjuntos, historial } = useSGV();

  if (historial.length === 0) {
    return (
      <main className="pagina">
        <h1>Estadísticas de Uso</h1>
        <p className="vacio">Aún no hay usos registrados en Favoritos e Historial. ¡Usa tu planificador para generar estadísticas!</p>
      </main>
    );
  }

  const usosPrendas = [];
  for (let i = 0; i < prendas.length; i++) {
    const p = prendas[i];
    const usos = historial.filter((h) => h.prendas && h.prendas.includes(p.id)).length;
    usosPrendas.push({ nombre: p.nombre, usos: usos });
  }

  const usosConjuntos = [];
  for (let i = 0; i < conjuntos.length; i++) {
    const c = conjuntos[i];
    const usos = historial.filter((h) => h.conjuntoId === c.id).length;
    usosConjuntos.push({ nombre: c.nombre, usos: usos });
  }

  const usosEstilos = [];
  for (let i = 0; i < conjuntos.length; i++) {
    sumarEstilo(usosEstilos, conjuntos[i].estilo, 0);
  }
  for (let i = 0; i < historial.length; i++) {
    sumarEstilo(usosEstilos, historial[i].estilo, 1);
  }

  return (
    <main className="pagina">
      <h1 style={{ textAlign: 'center', marginBottom: '10px' }}>Estadísticas de Uso</h1>
      <p className="vacio" style={{ textAlign: 'center', marginBottom: '30px' }}>
        Análisis visual basado en tu historial y prendas registradas.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '20px' }}>
        <GraficoBarras titulo="Prendas más usadas" data={usosPrendas} />
        <GraficoBarras titulo="Conjuntos más usados" data={usosConjuntos} />
        <GraficoPastel titulo="Distribución por Estilos" data={usosEstilos} />
      </div>
    </main>
  );
}