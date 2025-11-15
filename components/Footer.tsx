import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold mb-2">DreamMind AI</h3>
            <p className="text-sm text-foreground/60">Analiza tus sueños con ciencia y empatía.</p>
          </div>
          <div>
            <h3 className="font-bold mb-2">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="text-sm text-foreground/60 hover:text-foreground">Política de Privacidad</Link></li>
              <li><Link href="/terms" className="text-sm text-foreground/60 hover:text-foreground">Términos y Condiciones</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2">Social</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-foreground/60 hover:text-foreground">Twitter</a></li>
              <li><a href="#" className="text-sm text-foreground/60 hover:text-foreground">Facebook</a></li>
              <li><a href="#" className="text-sm text-foreground/60 hover:text-foreground">Instagram</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2">Newsletter</h3>
            <p className="text-sm text-foreground/60 mb-2">Suscríbete para recibir consejos diarios.</p>
            <form className="flex">
              <input type="email" placeholder="Tu email" className="w-full px-3 py-2 text-sm border rounded-l-md focus:outline-none focus:ring-2 focus:ring-ring" />
              <button type="submit" className="px-4 py-2 text-sm font-medium text-primary-foreground bg-primary rounded-r-md hover:bg-primary/90">Suscribirse</button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}
