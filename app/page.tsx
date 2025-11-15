export default function HomePage() {
  return (
    <div className="container mx-auto px-4">
      {/* Hero */}
      <section className="text-center py-20">
        <h1 className="text-4xl font-bold mb-4">Analiza tus sueños con ciencia y empatía</h1>
        <p className="text-lg text-foreground/80 mb-8">Interpreta tus sueños con un análisis científico y recomendaciones prácticas. Guarda tus sueños y explora tendencias globales.</p>
        <div className="flex justify-center">
          <input type="text" placeholder="Describe tu sueño en una línea…" className="w-full max-w-md px-4 py-3 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary" aria-label="Describe tu sueño" />
          <button className="px-6 py-3 font-semibold text-white bg-primary rounded-r-md hover:bg-primary/90" aria-label="Analizar ahora">Analizar ahora</button>
        </div>
        <p className="text-sm text-foreground/60 mt-4">Gratis · Basado en psicología · No es diagnóstico</p>
      </section>

      {/* Cómo funciona */}
      <section className="py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Cómo funciona</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-8 border rounded-lg">
            <h3 className="text-xl font-bold mb-4">1. Escribe tu sueño</h3>
            <p className="text-foreground/80">Describe tu sueño con el mayor detalle posible para un análisis preciso.</p>
          </div>
          <div className="p-8 border rounded-lg">
            <h3 className="text-xl font-bold mb-4">2. La IA analiza científicamente</h3>
            <p className="text-foreground/80">Nuestra IA utiliza principios psicológicos para interpretar los símbolos y emociones.</p>
          </div>
          <div className="p-8 border rounded-lg">
            <h3 className="text-xl font-bold mb-4">3. Recibes interpretación + consejos</h3>
            <p className="text-foreground/80">Obtén un análisis detallado y consejos prácticos para tu bienestar.</p>
          </div>
        </div>
      </section>

      {/* Resultados de ejemplo */}
      <section className="py-20 bg-muted/40">
        <h2 className="text-3xl font-bold text-center mb-12">Resultados de ejemplo</h2>
        <div className="max-w-2xl mx-auto">
          <div className="border rounded-lg p-6 mb-4">
            <h4 className="font-bold">Soñar con volar</h4>
            <p className="text-sm text-foreground/80">Emociones: Libertad, Euforia. Consejos: Explora nuevas oportunidades.</p>
          </div>
          <div className="border rounded-lg p-6 mb-4">
            <h4 className="font-bold">Soñar que se caen los dientes</h4>
            <p className="text-sm text-foreground/80">Emociones: Ansiedad, Inseguridad. Consejos: Comunica tus preocupaciones.</p>
          </div>
        </div>
      </section>

      {/* Sección Diccionario / Búsquedas populares */}
      <section className="py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Búsquedas populares</h2>
        <div className="flex justify-center gap-4">
          <button className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full">caer</button>
          <button className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full">dientes</button>
          <button className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full">persecución</button>
        </div>
      </section>

      {/* Tendencias en vivo */}
      <section className="py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Tendencias en vivo</h2>
        <div className="max-w-md mx-auto">
          <ul className="space-y-4">
            <li className="flex justify-between p-4 border rounded-lg"><span>Volar</span><span>1,234</span></li>
            <li className="flex justify-between p-4 border rounded-lg"><span>Agua</span><span>987</span></li>
            <li className="flex justify-between p-4 border rounded-lg"><span>Examen</span><span>765</span></li>
          </ul>
        </div>
      </section>

      {/* Testimonios */}
      <section className="py-20 bg-muted/40">
        <h2 className="text-3xl font-bold text-center mb-12">Testimonios</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <p className="text-foreground/80 mb-4">"Una herramienta increíble para entender mejor mis sueños."</p>
            <p className="font-bold">- Ana, España</p>
          </div>
          <div className="p-6">
            <p className="text-foreground/80 mb-4">"Me ha ayudado a identificar patrones de estrés en mi vida."</p>
            <p className="font-bold">- Carlos, México</p>
          </div>
          <div className="p-6">
            <p className="text-foreground/80 mb-4">"El análisis es sorprendentemente preciso y útil."</p>
            <p className="font-bold">- Lucía, Argentina</p>
          </div>
        </div>
      </section>

      {/* Blog highlights */}
      <section className="py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Blog</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="border rounded-lg overflow-hidden">
            <img src="https://placehold.co/600x400" alt="Ilustración abstracta sobre la ciencia de los sueños" className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="font-bold mb-2">La ciencia detrás de los sueños</h3>
              <p className="text-sm text-foreground/80">Explora lo que dice la ciencia sobre por qué soñamos.</p>
            </div>
          </div>
          <div className="border rounded-lg overflow-hidden">
            <img src="https://placehold.co/600x400" alt="Persona durmiendo pacíficamente" className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="font-bold mb-2">Cómo mejorar la calidad de tu sueño</h3>
              <p className="text-sm text-foreground/80">Consejos prácticos para un descanso reparador.</p>
            </div>
          </div>
          <div className="border rounded-lg overflow-hidden">
            <img src="https://placehold.co/600x400" alt="Representación visual de símbolos de sueños comunes" className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="font-bold mb-2">Los sueños más comunes y su significado</h3>
              <p className="text-sm text-foreground/80">Un vistazo a los patrones de sueños más frecuentes.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
