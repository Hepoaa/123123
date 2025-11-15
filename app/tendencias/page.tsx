"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Caída', count: 450 },
  { name: 'Persecución', count: 320 },
  { name: 'Volar', count: 670 },
  { name: 'Agua', count: 510 },
  { name: 'Examen', count: 230 },
];

export default function TendenciasPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero */}
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Tendencias de sueños hoy</h1>
        <p className="text-lg text-foreground/80">
          Descubre los símbolos y emociones más soñadas esta semana.
        </p>
      </section>

      {/* Top símbolos */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 text-center">Top 5 símbolos del día</h2>
        <div className="grid md:grid-cols-5 gap-4">
          <div className="p-6 border rounded-lg text-center">
            <p className="font-bold text-xl">Volar</p>
            <p className="text-3xl">670</p>
          </div>
          <div className="p-6 border rounded-lg text-center">
            <p className="font-bold text-xl">Agua</p>
            <p className="text-3xl">510</p>
          </div>
          <div className="p-6 border rounded-lg text-center">
            <p className="font-bold text-xl">Caída</p>
            <p className="text-3xl">450</p>
          </div>
          <div className="p-6 border rounded-lg text-center">
            <p className="font-bold text-xl">Persecución</p>
            <p className="text-3xl">320</p>
          </div>
          <div className="p-6 border rounded-lg text-center">
            <p className="font-bold text-xl">Examen</p>
            <p className="text-3xl">230</p>
          </div>
        </div>
      </section>

      {/* Gráfica temporal */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 text-center">Evolución de símbolos (últimos 30 días)</h2>
        <div className="w-full h-96" role="img" aria-label="Gráfico de barras que muestra la popularidad de los símbolos de los sueños en los últimos 30 días. Los símbolos incluyen Caída, Persecución, Volar, Agua y Examen.">
          <ResponsiveContainer>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Insights generados por IA */}
      <section>
        <h2 className="text-3xl font-bold mb-6 text-center">Insights generados por IA</h2>
        <div className="max-w-2xl mx-auto">
          <ul className="list-disc list-inside space-y-2">
            <li>El aumento en sueños sobre "volar" podría indicar un deseo colectivo de libertad.</li>
            <li>Los sueños sobre "exámenes" son más comunes durante la temporada de exámenes académicos.</li>
            <li>La frecuencia de sueños sobre "agua" a menudo se correlaciona con eventos climáticos importantes.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
