

export const Footer = () => {
  return (
    <footer id="contacto" className="bg-brand-900 text-brand-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 border-b border-brand-800 pb-16">
        <div>
          <h2 className="font-display text-3xl mb-6">Floresteria Beatriz<span className="text-brand-400">.</span></h2>
          <p className="text-brand-300 font-body max-w-sm">
            Creando momentos inolvidables a través de la belleza natural de las flores. 
            Diseños florales elegantes para toda ocasión.
          </p>
        </div>
        
        <div>
          <h3 className="font-display text-xl mb-6 text-brand-200">Contacto</h3>
          <ul className="space-y-4 font-body text-brand-300">
            <li className="flex items-start gap-3">
              <span className="mt-1 block w-1.5 h-1.5 bg-brand-400 rounded-full shrink-0" />
              <span>+503 7000-0000</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 block w-1.5 h-1.5 bg-brand-400 rounded-full shrink-0" />
              <span>hola@floresteriabeatriz.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-brand-400 font-body">
        <p>© {new Date().getFullYear()} Floresteria Beatriz. Todos los derechos reservados.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-brand-200 transition-colors">Instagram</a>
          <a href="#" className="hover:text-brand-200 transition-colors">Facebook</a>
          <a href="#" className="hover:text-brand-200 transition-colors">WhatsApp</a>
        </div>
      </div>
    </footer>
  );
};
