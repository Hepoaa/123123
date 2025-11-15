export default function ContactoPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">Contacto</h1>
      <div className="max-w-xl mx-auto">
        <form className="p-8 border rounded-lg">
          <div className="mb-4">
            <label htmlFor="name" className="block font-bold mb-2">Nombre</label>
            <input type="text" id="name" className="w-full px-3 py-2 border rounded-md" aria-label="Tu nombre" />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block font-bold mb-2">Email</label>
            <input type="email" id="email" className="w-full px-3 py-2 border rounded-md" aria-label="Tu email" />
          </div>
          <div className="mb-4">
            <label htmlFor="subject" className="block font-bold mb-2">Asunto</label>
            <input type="text" id="subject" className="w-full px-3 py-2 border rounded-md" aria-label="Asunto del mensaje" />
          </div>
          <div className="mb-4">
            <label htmlFor="message" className="block font-bold mb-2">Mensaje</label>
            <textarea id="message" className="w-full h-32 px-3 py-2 border rounded-md" aria-label="Tu mensaje"></textarea>
          </div>
          <button type="submit" className="w-full px-6 py-3 font-semibold text-white bg-primary rounded-md hover:bg-primary/90" aria-label="Enviar mensaje">Enviar</button>
        </form>
      </div>
    </div>
  );
}
