import Link from 'next/link';

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">Artículos sobre sueños y bienestar</h1>

      <div className="grid md:grid-cols-4 gap-8">
        <div className="md:col-span-3">
          {/* Listado de artículos */}
          <div className="space-y-8">
            <article className="border rounded-lg overflow-hidden flex">
              <img src="https://placehold.co/400x300" alt="Ilustración abstracta sobre la ciencia de los sueños" className="w-1/3 object-cover" />
              <div className="p-6 w-2/3">
                <h2 className="font-bold text-2xl mb-2"><Link href="/blog/la-ciencia-detras-de-los-suenos">La ciencia detrás de los sueños</Link></h2>
                <p className="text-sm text-foreground/60 mb-4">Explora lo que dice la ciencia sobre por qué soñamos.</p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-secondary rounded-full text-xs">ciencia</span>
                  <span className="px-2 py-1 bg-secondary rounded-full text-xs">sueños</span>
                </div>
              </div>
            </article>
            <article className="border rounded-lg overflow-hidden flex">
              <img src="https://placehold.co/400x300" alt="Persona durmiendo pacíficamente" className="w-1/3 object-cover" />
              <div className="p-6 w-2/3">
                <h2 className="font-bold text-2xl mb-2"><Link href="/blog/como-mejorar-la-calidad-de-tu-sueno">Cómo mejorar la calidad de tu sueño</Link></h2>
                <p className="text-sm text-foreground/60 mb-4">Consejos prácticos para un descanso reparador.</p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-secondary rounded-full text-xs">bienestar</span>
                  <span className="px-2 py-1 bg-secondary rounded-full text-xs">sueño</span>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Sidebar */}
        <aside>
          <div className="p-6 border rounded-lg">
            <h3 className="font-bold mb-4">Top Posts</h3>
            <ul className="space-y-2">
              <li className="text-sm text-foreground/80 hover:text-foreground"><Link href="#" aria-label="Leer el artículo La ciencia detrás de los sueños">La ciencia detrás de los sueños</Link></li>
              <li className="text-sm text-foreground/80 hover:text-foreground"><Link href="#" aria-label="Leer el artículo Los sueños más comunes">Los sueños más comunes</Link></li>
            </ul>
          </div>
          <div className="p-6 mt-8 border rounded-lg">
            <h3 className="font-bold mb-4">Categorías</h3>
            <ul className="space-y-2">
              <li className="text-sm text-foreground/80 hover:text-foreground"><Link href="#" aria-label="Ver todos los artículos en la categoría Ciencia">Ciencia</Link></li>
              <li className="text-sm text-foreground/80 hover:text-foreground"><Link href="#" aria-label="Ver todos los artículos en la categoría Bienestar">Bienestar</Link></li>
              <li className="text-sm text-foreground/80 hover:text-foreground"><Link href="#" aria-label="Ver todos los artículos en la categoría Interpretación">Interpretación</Link></li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
