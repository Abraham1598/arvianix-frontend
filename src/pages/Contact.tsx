import Navbar from "../components/Navbar";

export default function Contact() {
  return (
    <div className="bg-[#050505] min-h-screen text-white">
      <Navbar />

      <section className="pt-40 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#C6A15B] uppercase tracking-[0.3em] text-sm mb-5">
            Contacto
          </p>

          <h1 className="text-6xl md:text-7xl font-semibold tracking-tight">
            Hablemos.
          </h1>

          <p className="text-white/60 text-xl mt-8">
            Desarrollo web, ecommerce, automatización y soluciones
            empresariales para potenciar tu negocio.
          </p>

          <div className="mt-14 flex justify-center gap-5 flex-wrap">
            <a
              href="https://wa.me/59800000000"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-2xl bg-white text-black font-medium hover:scale-105 transition"
            >
              WhatsApp
            </a>

            <a
              href="mailto:contacto@arvianix.com"
              className="px-8 py-4 rounded-2xl border border-white/20 hover:border-[#C6A15B] transition"
            >
              Email
            </a>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <div className="border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-3">Email</h3>
              <p className="text-white/60">
                contacto@arvianix.com
              </p>
            </div>

            <div className="border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-3">WhatsApp</h3>
              <p className="text-white/60">
                +598 00 000 000
              </p>
            </div>

            <div className="border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-3">Ubicación</h3>
              <p className="text-white/60">
                Montevideo, Uruguay
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}