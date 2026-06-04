import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navigation = [
  {
    name: "SERVICIOS",
    link: "#",

    items: [
      {
        label: "Notebooks",
        href: "/services/notebooks",
      },

      {
        label: "PCs",
        href: "/pc",
      },

      {
        label: "Apple",
        href: "#",
      },

      {
        label: "Celulares",
        href: "/mobile",
      },

      {
        label: "Redes",
        href: "#",
      },
    ],
  },

  {
    name: "DESARROLLO",
    link: "#",

    items: [
      {
        label: "Páginas Web",
        href: "#",
      },

      {
        label: "Apps Mobile",
        href: "#",
      },

      {
        label: "APIs",
        href: "#",
      },

      {
        label: "Ecommerce",
        href: "#",
      },

      {
        label: "Bases de Datos",
        href: "#",
      },

      {
        label: "Automatización",
        href: "#",
      },
    ],
  },

  {
    name: "TIENDA",
    link: "/store",

    items: [
      {
        label: "Informática",
        href: "/store",
      },

      {
        label: "Raspberry",
        href: "/store",
      },

      {
        label: "Gaming",
        href: "/store",
      },

      {
        label: "Networking",
        href: "/store",
      },

      {
        label: "Accesorios",
        href: "/store",
      },
    ],
  },

  {
    name: "EMPRESAS",
    link: "#",

    items: [
      {
        label: "Infraestructura",
        href: "#",
      },

      {
        label: "Cloud",
        href: "#",
      },

      {
        label: "Servidores",
        href: "#",
      },

      {
        label: "Consultoría",
        href: "#",
      },
    ],
  },
];

export default function Navbar() {

  const [scrolled, setScrolled] = useState(false);

  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-500
        ${
          scrolled
            ? "bg-black/70 backdrop-blur-2xl border-b border-white/10"
            : "bg-transparent"
        }
      `}
    >

      <div className="max-w-7xl mx-auto px-6 md:px-10 h-[82px] flex items-center justify-between">

        {/* LOGO */}
        <a
          href="/"
          className="flex items-center gap-4 group"
        >

          <img
            src="/logo.png"
            alt="Arvianix"
            className="
              w-14
              h-14
              object-contain
              transition
              duration-300
              group-hover:scale-105
            "
          />

          <span className="text-2xl font-semibold tracking-wide text-[#C6A15B]">
            Arvianix
          </span>

        </a>

        {/* NAVIGATION */}
        <nav className="hidden lg:flex items-center gap-10 text-sm font-medium">

          {navigation.map((cat) => (
            <div
              key={cat.name}
              className="relative"
              onMouseEnter={() => setOpenMenu(cat.name)}
              onMouseLeave={() => setOpenMenu(null)}
            >

              <a
                href={cat.link}
                className="
                  text-[#C6A15B]
                  hover:text-white
                  transition
                  tracking-wide
                "
              >
                {cat.name}
              </a>

              <AnimatePresence>

                {openMenu === cat.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.25 }}
                    className="
                      absolute top-12 left-1/2
                      -translate-x-1/2
                      w-[430px]
                      rounded-3xl
                      bg-black/90
                      backdrop-blur-2xl
                      border border-white/10
                      shadow-[0_25px_70px_rgba(0,0,0,0.7)]
                      p-8
                    "
                  >

                    <div className="grid grid-cols-2 gap-6">

                      {cat.items.map((item: any) => (

                        <a
                          key={item.label}
                          href={item.href}
                          className="
                            text-white/70
                            hover:text-white
                            transition
                            text-sm
                          "
                        >
                          {item.label}
                        </a>

                      ))}

                    </div>

                  </motion.div>
                )}

              </AnimatePresence>

            </div>
          ))}

          {/* NOSOTROS */}
          <a
            href="/about"
            className="
              text-[#C6A15B]
              hover:text-white
              transition
              tracking-wide
            "
          >
            NOSOTROS
          </a>

          {/* CONTACTO */}
          <a
            href="/contact"
            className="
              text-[#C6A15B]
              hover:text-white
              transition
              tracking-wide
            "
          >
            CONTACTO
          </a>

        </nav>

      </div>

    </motion.header>
  );
}
