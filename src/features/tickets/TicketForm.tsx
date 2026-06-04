import { useState } from "react";

export default function TicketForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    console.log({ title, description });
    alert("Ticket enviado (modo frontend)");
  };

  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10">

      <h2 className="text-xl mb-4">Crear Ticket</h2>

      <input
        className="w-full p-3 mb-3 bg-black border border-white/10 rounded-lg"
        placeholder="Título del problema"
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="w-full p-3 mb-3 bg-black border border-white/10 rounded-lg"
        placeholder="Descripción"
        onChange={(e) => setDescription(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="bg-[#C6A15B] text-black px-6 py-3 rounded-xl font-semibold"
      >
        Enviar ticket
      </button>

    </div>
  );
}
