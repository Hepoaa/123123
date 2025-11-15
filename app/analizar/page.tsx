"use client";

import { useState } from 'react';

export default function AnalizarPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(false);

  const handleAnalysis = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setResult(true);
    }, 3000);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {/* Formulario principal */}
          <h1 className="text-3xl font-bold mb-6">Interpretador de sueños</h1>
          <div className="p-8 border rounded-lg">
            <textarea
              className="w-full h-48 p-4 border rounded-md"
              placeholder="Escribe tu sueño con la mayor cantidad de detalles: escenarios, personas, emociones…"
              aria-label="Escribe tu sueño"
            ></textarea>
            <div className="flex items-center my-4">
              <input type="checkbox" id="anon" className="mr-2" aria-label="Guardar sueño de forma anónima para tendencias" />
              <label htmlFor="anon" className="text-sm text-foreground/80">Guardar sueño de forma anónima para tendencias</label>
            </div>
            <button
              onClick={handleAnalysis}
              className="w-full px-6 py-3 font-semibold text-white bg-primary rounded-md hover:bg-primary/90"
              disabled={loading}
              aria-label="Analizar sueño"
            >
              {loading ? 'Analizando…' : 'Analizar sueño'}
            </button>
          </div>

          {/* Indicador de progreso / Loading */}
          {loading && (
            <div className="text-center py-12" aria-live="polite">
              <p className="text-lg">Analizando… esto puede tardar unos segundos.</p>
            </div>
          )}

          {/* Resultado */}
          {result && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-4">Resumen</h2>
              <p>Sueño de escape con fuerte componente de estrés laboral.</p>

              <h3 className="text-xl font-bold mt-6 mb-4">Emociones detectadas</h3>
              <div className="flex gap-4">
                <span className="px-3 py-1 bg-secondary rounded-full">Ansiedad</span>
                <span className="px-3 py-1 bg-secondary rounded-full">Miedo</span>
              </div>

              <h3 className="text-xl font-bold mt-6 mb-4">Consejos de bienestar</h3>
              <ul className="list-disc list-inside space-y-2">
                <li>Identifica las fuentes de estrés en tu trabajo.</li>
                <li>Habla con alguien de confianza sobre tus preocupaciones.</li>
                <li>Practica técnicas de relajación antes de dormir.</li>
              </ul>
            </div>
          )}
        </div>

        {/* Panel lateral */}
        <aside>
          <div className="p-6 border rounded-lg">
            <h3 className="font-bold mb-4">Sueños similares</h3>
            <ul className="space-y-2">
              <li className="text-sm text-foreground/80 hover:text-foreground"><a href="#">Soñar con correr y no avanzar</a></li>
              <li className="text-sm text-foreground/80 hover:text-foreground"><a href="#">Perderse en un lugar desconocido</a></li>
            </ul>
          </div>
          <div className="p-6 mt-8 border rounded-lg">
            <h3 className="font-bold mb-4">Top símbolos hoy</h3>
            <ul className="space-y-2">
              <li className="text-sm">Agua</li>
              <li className="text-sm">Volar</li>
              <li className="text-sm">Examen</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
