export default function Gallery() {
  return (
    <section
      id="inicio"
      className="bg-white px-5 pb-10 sm:px-6 md:pb-14"
      aria-labelledby="malaga-title"
    >
      <div className="mx-auto grid max-w-5xl items-center gap-6 rounded-2xl border border-gray-100 bg-gray-50 p-6 shadow-sm sm:p-8 md:grid-cols-[1fr_auto] md:gap-10 md:p-10">
        <div className="text-center md:text-left">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[--color-secondary] sm:text-sm">
            Nuestra identidad
          </p>
          <h1 id="malaga-title" className="mb-3 text-2xl font-bold text-[--color-primary] md:text-3xl">
            Inspirados en Málaga
          </h1>
          <p className="mx-auto max-w-2xl leading-relaxed text-gray-700 md:mx-0">
            Nuestra imagen une el agua y el bombeo con elementos de la ciudad:
            la Catedral, las palmeras, la noria, el puerto, las montañas y las
            gaviotas.
          </p>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[--color-gold] md:mx-0" />
        </div>
        <div className="mx-auto w-full max-w-[260px] rounded-xl bg-white p-2 sm:max-w-[280px] md:max-w-[300px]">
          <img
            src="/costa-presion-malaga.jpeg"
            alt="Imagen corporativa de CostaPresión Málaga: gota con motor, ola y silueta de Málaga, con el lema Bombeo, Fontanería y Mantenimiento"
            className="h-auto w-full object-contain"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
