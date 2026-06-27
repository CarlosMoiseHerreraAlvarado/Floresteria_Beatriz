

export const Hero = () => {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-brand-50">
      <div className="max-w-7xl mx-auto px-4 w-full flex flex-col-reverse md:flex-row items-center gap-12 py-12 md:py-0">
        
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left z-10 relative">
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-brand-200 rounded-full blur-3xl opacity-50 mix-blend-multiply pointer-events-none" />
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-brand-900 leading-[1.1] mb-6">
            El lenguaje<br/><i className="text-brand-500 font-serif">de las flores</i>
          </h1>
          <p className="font-body text-lg md:text-xl text-brand-700 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
            Arreglos florales artesanales para expresar lo que las palabras no pueden. 
            Diseño clásico y elegante en cada detalle.
          </p>
          <a 
            href="#productos" 
            className="inline-flex items-center justify-center px-8 py-4 bg-brand-900 text-brand-50 rounded-full font-medium hover:bg-brand-700 transition-colors duration-300 shadow-xl shadow-brand-900/20"
          >
            Ver Colección
          </a>
        </div>

        {/* Image Content */}
        <div className="flex-1 relative w-full max-w-lg md:max-w-none mx-auto">
          <div className="aspect-[3/4] md:aspect-[4/5] overflow-hidden rounded-custom shadow-irregular rotate-2 hover:rotate-0 transition-transform duration-700">
            <img 
              src="https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=1200" 
              alt="Flores hermosas" 
              className="w-full h-full object-cover object-center scale-105 hover:scale-100 transition-transform duration-700"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 w-32 h-32 md:w-40 md:h-40 rounded-full border border-brand-300 border-dashed animate-spin-slow pointer-events-none" style={{ animationDuration: '20s' }} />
        </div>

      </div>
    </section>
  );
};
