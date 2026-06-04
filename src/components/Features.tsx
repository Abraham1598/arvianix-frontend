import ScrollReveal from "../components/ui/ScrollReveal";
import { useNavigate } from "react-router-dom";

export default function Features() {
  const navigate = useNavigate();

  return (
    <section className="py-32 bg-black text-white">

      <ScrollReveal>
        <div className="text-center mb-16">
          <h2 className="text-5xl font-semibold tracking-tight">
            Servicios <span className="text-[#C8A24A]">Premium</span>
          </h2>

          <p className="text-white/50 mt-4">
            Experiencia técnica de nivel empresarial
          </p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">

        <ScrollReveal>
          <div
            onClick={() => navigate("/servicios/pc")}
            className="cursor-pointer p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-[#C8A24A]/50 transition"
          >
            <h3 className="text-xl font-semibold">Reparación PC</h3>
            <p className="text-white/50 mt-3 text-sm">
              Diagnóstico y optimización profesional.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div
            onClick={() => navigate("/servicios/notebook")}
            className="cursor-pointer p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-[#C8A24A]/50 transition"
          >
            <h3 className="text-xl font-semibold">Reparación Notebook</h3>
            <p className="text-white/50 mt-3 text-sm">
              Servicio especializado en portátiles.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div
            onClick={() => navigate("/servicios/moviles")}
            className="cursor-pointer p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-[#C8A24A]/50 transition"
          >
            <h3 className="text-xl font-semibold">Reparación Móviles</h3>
            <p className="text-white/50 mt-3 text-sm">
              Hardware y software avanzado.
            </p>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}