import TicketForm from "../features/tickets/TicketForm";
import TicketList from "../features/tickets/TicketList";

export default function Tickets() {
  return (
    <div className="p-10 bg-black text-white">

      <h1 className="text-3xl font-semibold mb-8">
        Sistema de Tickets
      </h1>

      <div className="grid md:grid-cols-2 gap-10">

        <TicketForm />
        <TicketList />

      </div>

    </div>
  );
}