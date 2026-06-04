export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">

      <div
        className="
          max-w-7xl
          mx-auto
          px-6 md:px-10
          py-16
        "
      >

        {/* TOP */}
        <div
          className="
            flex flex-col md:flex-row
            items-start justify-between
            gap-12
          "
        >

          {/* BRAND */}
          <div>

            <img
              src="/logo.png"
              alt="Arvianix"
              className="w-12 opacity-90 mb-5"
            />

            <h3
              className="
                text-2xl
                font-semibold
                text-white
              "
            >
              Arvianix
            </h3>

            <p
              className="
                mt-4
                text-white/50
                max-w-md
                leading-relaxed
              "
            >
              Tecnología premium, reparación avanzada
              y experiencia digital inspirada en marcas
              modernas.
            </p>

          </div>

          {/* LINKS */}
          <div
            className="
              flex flex-col md:flex-row
              gap-12 md:gap-20
            "
          >

            <div>

              <h4 className="text-white mb-5 font-medium">
                Services
              </h4>

              <div className="flex flex-col gap-3 text-white/50">

                <a href="/pc" className="hover:text-white transition">
                  PC Service
                </a>

                <a href="/notebook" className="hover:text-white transition">
                  Notebook Repair
                </a>

                <a href="/mobile" className="hover:text-white transition">
                  Mobile Service
                </a>

              </div>

            </div>

            <div>

              <h4 className="text-white mb-5 font-medium">
                Contact
              </h4>

              <div className="flex flex-col gap-3 text-white/50">

                <a
                  href="https://wa.me/59891878891"
                  className="hover:text-white transition"
                >
                  WhatsApp
                </a>

                <a
                  href="mailto:contacto@arvianix.com"
                  className="hover:text-white transition"
                >
                  Email
                </a>

              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div
          className="
            mt-16
            pt-6
            border-t border-white/10
            flex flex-col md:flex-row
            items-center justify-between
            gap-4
            text-sm
            text-white/35
          "
        >

          <p>
            © 2026 Arvianix. All rights reserved.
          </p>

          <div className="flex gap-6">

            <a href="#" className="hover:text-white transition">
              Privacy
            </a>

            <a href="#" className="hover:text-white transition">
              Terms
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}