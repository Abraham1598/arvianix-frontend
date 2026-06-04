import { tickets } from "./ticket.mock";

const phone = "598XXXXXXXX"; // TU WHATSAPP EMPRESA

export default function TicketList() {
  return (
    <div className="space-y-4">

      {tickets.map((t) => (
        <div
          key={t.id}
          className="p-5 rounded-xl bg-white/5 border border-white/10"
        >

          <h3 className="font-semibold">{t.title}</h3>

          <p className="text-white/60 text-sm mt-1">
            {t.description}
          </p>

          <p className="text-xs mt-2 text-[#C6A15B]">
            Estado: {t.status}
          </p>

          {/* WHATSAPP BUTTON */}
          <a
            href={`https://wa.me/${phone}?text=Hola%20tengo%20un%20ticket%20con%20ID%20${t.id}%20-%20${t.title}`}
            target="_blank"
            className="inline-block mt-3 text-sm text-[#C6A15B] hover:underline"
          >
            Continuar por WhatsApp →
          </a>

        </div>
      ))}

    </div>
  );
}