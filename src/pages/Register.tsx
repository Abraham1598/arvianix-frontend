export default function Register() {
  return (
    <div className="h-screen flex items-center justify-center bg-black">

      <div className="w-96 p-8 rounded-2xl bg-white/5 border border-white/10">

        <h1 className="text-2xl mb-6">Registro Arvianix</h1>

        <input className="w-full p-3 mb-3 bg-white/5 border border-white/10 rounded-lg" placeholder="Email" />
        <input className="w-full p-3 mb-3 bg-white/5 border border-white/10 rounded-lg" placeholder="Password" />
        <input className="w-full p-3 mb-6 bg-white/5 border border-white/10 rounded-lg" placeholder="Confirm Password" />

        <button className="w-full bg-[#C6A15B] text-black py-3 rounded-xl font-semibold">
          Crear cuenta
        </button>

      </div>

    </div>
  );
}