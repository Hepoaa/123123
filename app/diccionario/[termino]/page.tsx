export default function DiccionarioTerminoPage({ params }: { params: { termino: string } }) {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {/* Hero */}
          <section className="mb-12">
            <h1 className="text-4xl font-bold mb-4">Soñar con "{params.termino}" — significado científico y psicológico</h1>
            <p className="text-lg text-foreground/80">
              Significado psicológico de soñar con caídas: emociones comunes, causas y estudios relacionados.
            </p>
          </section>

          {/* Secciones */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Resumen rápido</h2>
            <p className="mb-6">Soñar con caerse es una experiencia común que a menudo se asocia con sentimientos de inseguridad, inestabilidad o falta de control en la vida de una persona. Puede reflejar ansiedades sobre el trabajo, las relaciones o las finanzas.</p>

            <h3 className="text-xl font-bold mb-4">Emociones asociadas</h3>
            <div className="flex gap-4 mb-6">
              <span className="px-3 py-1 bg-secondary rounded-full">Ansiedad</span>
              <span className="px-3 py-1 bg-secondary rounded-full">Miedo</span>
              <span className="px-3 py-1 bg-secondary rounded-full">Inseguridad</span>
            </div>

            <h3 className="text-xl font-bold mb-4">Causas frecuentes</h3>
            <ul className="list-disc list-inside space-y-2 mb-6">
              <li>Estrés laboral o académico.</li>
              <li>Conflictos en relaciones personales.</li>
              <li>Incertidumbre sobre el futuro.</li>
            </ul>

            <h3 className="text-xl font-bold mb-4">Ejemplos de sueños</h3>
            <div className="border rounded-lg p-6 mb-4">
              <p>"Soñé que caía de un edificio alto, sentía un vacío en el estómago."</p>
            </div>
            <div className="border rounded-lg p-6">
              <p>"Estaba caminando y de repente el suelo desapareció bajo mis pies."</p>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside>
          <div className="p-6 border rounded-lg">
            <h3 className="font-bold mb-4">Términos relacionados</h3>
            <ul className="space-y-2">
              <li className="text-sm text-foreground/80 hover:text-foreground"><a href="/diccionario/volar" aria-label="Leer más sobre soñar con volar">Volar</a></li>
              <li className="text-sm text-foreground/80 hover:text-foreground"><a href="/diccionario/agua" aria-label="Leer más sobre soñar con agua">Agua</a></li>
              <li className="text-sm text-foreground/80 hover:text-foreground"><a href="/diccionario/persecucion" aria-label="Leer más sobre soñar con persecución">Persecución</a></li>
            </ul>
          </div>
          <div className="p-6 mt-8 border rounded-lg">
            <h3 className="font-bold mb-4">Analiza tu sueño</h3>
            <p className="text-sm text-foreground/80 mb-4">¿Tu sueño incluye este símbolo? Analízalo ahora para obtener una interpretación completa.</p>
            <a href="/analizar" className="w-full text-center px-6 py-3 font-semibold text-white bg-primary rounded-md hover:bg-primary/90 block" aria-label="Analizar tu sueño ahora">Analizar sueño</a>
          </div>
        </aside>
      </div>
    </div>
  );
}
