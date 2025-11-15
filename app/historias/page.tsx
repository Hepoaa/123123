"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const emotionsData = [
  { name: 'Ene', Ansiedad: 40, Alegría: 24, Miedo: 22 },
  { name: 'Feb', Ansiedad: 30, Alegría: 13, Miedo: 20 },
  { name: 'Mar', Ansiedad: 20, Alegría: 58, Miedo: 29 },
  { name: 'Abr', Ansiedad: 27, Alegría: 39, Miedo: 10 },
];

export default function HistoriasPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Mis sueños</h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {/* Listado de sueños */}
          <div className="space-y-6">
            <div className="p-6 border rounded-lg">
              <h3 className="font-bold text-xl mb-2">Soñar con volar sobre una ciudad</h3>
              <p className="text-sm text-foreground/60 mb-4">12 de Enero, 2023</p>
              <p className="text-foreground/80">Un sueño vívido donde volaba libremente sobre una ciudad iluminada, sintiendo euforia y una sensación de poder.</p>
              <div className="flex gap-4 mt-4">
                <span className="px-3 py-1 bg-secondary rounded-full text-sm">Alegría</span>
                <span className="px-3 py-1 bg-secondary rounded-full text-sm">Libertad</span>
              </div>
            </div>
            <div className="p-6 border rounded-lg">
              <h3 className="font-bold text-xl mb-2">Examen sorpresa de matemáticas</h3>
              <p className="text-sm text-foreground/60 mb-4">23 de Febrero, 2023</p>
              <p className="text-foreground/80">Estaba en un aula y de repente me daban un examen de matemáticas para el que no había estudiado. Sentí mucha ansiedad.</p>
              <div className="flex gap-4 mt-4">
                <span className="px-3 py-1 bg-secondary rounded-full text-sm">Ansiedad</span>
                <span className="px-3 py-1 bg-secondary rounded-full text-sm">Estrés</span>
              </div>
            </div>
          </div>
        </div>

        {/* Panel estadísticas y Ajustes */}
        <aside>
          <div className="p-6 border rounded-lg">
            <h3 className="font-bold mb-4">Estadísticas de emociones</h3>
            <div className="w-full h-64" role="img" aria-label="Gráfico de barras que muestra la frecuencia de diferentes emociones en tus sueños a lo largo del tiempo. Las emociones incluyen Ansiedad, Alegría y Miedo.">
              <ResponsiveContainer>
                <BarChart data={emotionsData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis type="category" dataKey="name" />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Ansiedad" stackId="a" fill="#8884d8" />
                  <Bar dataKey="Alegría" stackId="a" fill="#82ca9d" />
                  <Bar dataKey="Miedo" stackId="a" fill="#ffc658" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="p-6 mt-8 border rounded-lg">
            <h3 className="font-bold mb-4">Ajustes de privacidad</h3>
            <button className="w-full mb-4 px-4 py-2 text-sm font-medium border rounded-md hover:bg-muted" aria-label="Exportar mis sueños en formato CSV">Exportar mis sueños (CSV)</button>
            <button className="w-full px-4 py-2 text-sm font-medium border rounded-md text-red-500 hover:bg-red-500 hover:text-white" aria-label="Eliminar todos mis datos de sueños">Eliminar todo</button>
          </div>
        </aside>
      </div>
    </div>
  );
}
