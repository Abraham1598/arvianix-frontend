import { motion } from "framer-motion";

const products = [
  {
    id: 1,
    name: "Cargador ROCA DC 3.5mm 12V/2A/24W Compatible con Ceibalita (RC-TC-35)",
    price: "$18",
    image: "/products/computacion1.jpg",
    category: "Computación",
  },

  {
    id: 2,
    name: "Lector de tarjetas MicroSD USB-C 2.0 / Gris / CLMH0 Vention",
    price: "$18",
    image: "/products/computacion2.jpg",
    category: "Computación",
  },

  {
    id: 3,
    name: "Raspberry Pi Pico RP2040 Zero",
    price: "$25",
    image: "/products/computacion3.jpg",
    category: "Computación",
  },

  {
    id: 4,
    name: "Carcasa ABS para Raspberry Pi 3B+ Transparente",
    price: "$16",
    image: "/products/computacion4.jpg",
    category: "Computación",
  },

  {
    id: 5,
    name: "Soporte para Auriculares Premium Metal KSOB0 Vention",
    price: "$29",
    image: "/products/computacion5.jpg",
    category: "Computación",
  },

  {
    id: 6,
    name: "Ventilador Dual para Raspberry Pi 3B+",
    price: "$14",
    image: "/products/computacion6.jpg",
    category: "Computación",
  },

  {
    id: 7,
    name: "Lector de Tarjetas SD+TF USB 3.0-A / Negro CLGB0 Vention",
    price: "$22",
    image: "/products/computacion7.jpg",
    category: "Computación",
  },

  {
    id: 8,
    name: "Soporte para Laptop Blanco KDNW0 Vention",
    price: "$34",
    image: "/products/computacion8.jpg",
    category: "Computación",
  },

  {
    id: 9,
    name: "Raspberry Pi Pico RP2040 ARM Cortex M0+ 133MHz 3 ADC 264KB RAM 2MB Flash (Tipo C)",
    price: "$28",
    image: "/products/computacion9.jpg",
    category: "Computación",
  },

  {
    id: 10,
    name: "Raspberry Pi Pico RP2040 ARM Cortex M0+ 133MHz 3 ADC 264KB RAM 2MB Flash (Micro)",
    price: "$28",
    image: "/products/computacion10.jpg",
    category: "Computación",
  },

  {
    id: 11,
    name: "Lector de Tarjetas Multifunción USB 2.0 / Gris CCJH0 Vention",
    price: "$17",
    image: "/products/computacion11.jpg",
    category: "Computación",
  },

  {
    id: 12,
    name: `Gabinete Externo microUSB para disco 2.5" SATA USB 3.0 HDD y SSD KPAB0 Vention`,
    price: "$39",
    image: "/products/computacion12.jpg",
    category: "Computación",
  },

  {
    id: 13,
    name: "Carcasa para Raspberry PI 4B Blanco/Rojo",
    price: "$24",
    image: "/products/computacion13.jpg",
    category: "Computación",
  },

  {
    id: 14,
    name: "Cargador Raspberry PI 5 Negro",
    price: "$31",
    image: "/products/computacion14.jpg",
    category: "Computación",
  },

  {
    id: 15,
    name: "INF020184 En stock Lector de tarjetas SD/TF USB 3.0 USB-A + USB-C Negro CLKB0 Vention",
    price: "$23",
    image: "/products/computacion15.jpg",
    category: "Computación",
  },

  {
    id: 16,
    name: "Carcasa de Aluminio con Ventilador de Doble Refrigeración para Raspberry Pi 3B+ Negro",
    price: "$45",
    image: "/products/computacion16.jpg",
    category: "Computación",
  },

  {
    id: 17,
    name: "Lector de tarjetas SD/TF USB C/USB 3.0/Micro USB Gris CCHH0 Vention",
    price: "$21",
    image: "/products/computacion17.jpg",
    category: "Computación",
  },

  {
    id: 18,
    name: "Ventilador Raspberry PI 5",
    price: "$18",
    image: "/products/computacion18.jpg",
    category: "Computación",
  },

  {
    id: 19,
    name: "Carcasa de Aluminio con Ventilador de Doble Refrigeración para Raspberry Pi 3B+ Dorado",
    price: "$49",
    image: "/products/computacion19.jpg",
    category: "Computación",
  },

  {
    id: 20,
    name: 'Gabinete Externo USB-C para disco 2.5" SATA USB 3.1 Gen2 HDD y SSD KPBB0 Vention',
    price: "$44",
    image: "/products/computacion20.jpg",
    category: "Computación",
  },

  {
    id: 21,
    name: "Soporte para Laptop Aluminio KDMI0 Vention",
    price: "$36",
    image: "/products/computacion21.jpg",
    category: "Computación",
  },

  {
    id: 22,
    name: 'Mochila para Laptop Water-Repellent 15.16" 20L / Negro KRMB0 Vention',
    price: "$59",
    image: "/products/computacion22.jpg",
    category: "Computación",
  },

  {
    id: 23,
    name: "Carcasa para Raspberry PI 5",
    price: "$27",
    image: "/products/computacion23.jpg",
    category: "Computación",
  },

  {
    id: 24,
    name: "Cargador Raspberry PI 4B 5V / 3A Tipo C",
    price: "$26",
    image: "/products/computacion24.jpg",
    category: "Computación",
  },

  {
    id: 25,
    name: 'Gabinete Externo SSD M.2 NVMe USB 3.1 Gen 2 USB-C Aluminio Vention',
    price: "$69",
    image: "/products/computacion25.jpg",
    category: "Computación",
  },

  {
    id: 26,
    name: "Cargador para Notebook 90W Universal c/8 Punteros",
    price: "$48",
    image: "/products/computacion26.jpg",
    category: "Computación",
  },

  {
    id: 27,
    name: "Cargador para Notebook 65W USB C-PD",
    price: "$54",
    image: "/products/computacion27.jpg",
    category: "Computación",
  },

  {
    id: 28,
    name: "Soporte Ajustable para Pies Brateck",
    price: "$39",
    image: "/products/computacion28.jpg",
    category: "Computación",
  },

  {
    id: 29,
    name: 'LDT66-C012 - Soporte Monitor Brazo Móvil Hasta 32" / 9Kg Brateck',
    price: "$95",
    image: "/products/computacion29.jpg",
    category: "Computación",
  },

  {
    id: 30,
    name: "Mochila para Laptop 45x28x15 cm Negro KROB0 Vention",
    price: "$57",
    image: "/products/computacion30.jpg",
    category: "Computación",
  },

  {
    id: 31,
    name: "Mochila para Laptop Water-Repellent 27L Negro KRLB0 Vention",
    price: "$64",
    image: "/products/computacion31.jpg",
    category: "Computación",
  },

  {
    id: 32,
    name: "Mochila Antirrobo c/USB Water-Repellent Negro KRKB0 Vention",
    price: "$72",
    image: "/products/computacion32.jpg",
    category: "Computación",
  },

  {
    id: 33,
    name: 'Mochila Water-Repellent 15.16" 20L Gris KRNB0 Vention',
    price: "$61",
    image: "/products/computacion33.jpg",
    category: "Computación",
  },

  {
    id: 34,
    name: 'Mochila Waterproof 15.16" 18L Negro KRPB0 Vention',
    price: "$68",
    image: "/products/computacion34.jpg",
    category: "Computación",
  },

  {
    id: 35,
    name: "Cargador Raspberry PI 5 Blanco",
    price: "$33",
    image: "/products/computacion35.jpg",
    category: "Computación",
  },

  {
    id: 36,
    name: 'Mochila Water-Repellent 15.16" 20L Negro KRRB0 Vention',
    price: "$66",
    image: "/products/computacion36.jpg",
    category: "Computación",
  },

  {
    id: 37,
    name: 'LDT63/C012 - Soporte Monitor Brazo Móvil Hasta 32" / 9Kg Brateck',
    price: "$92",
    image: "/products/computacion37.jpg",
    category: "Computación",
  },

  {
    id: 38,
    name: 'LDT63/C012G - Soporte Monitor Brazo Gaming Hasta 32" / 9Kg Brateck',
    price: "$109",
    image: "/products/computacion38.jpg",
    category: "Computación",
  },

  {
    id: 39,
    name: 'LDT63/C024G - Soporte Monitor Doble Brazo Hasta 32" / 9Kg Brateck',
    price: "$149",
    image: "/products/computacion39.jpg",
    category: "Computación",
  },

  {
    id: 40,
    name: 'Gabinete Externo M.2 NVMe SSD USB 4.0 USB-C Aluminio KPZH0 Vention',
    price: "$89",
    image: "/products/computacion40.jpg",
    category: "Computación",
  },

  {
    id: 41,
    name: "Raspberry PI 4B 4GB",
    price: "$119",
    image: "/products/computacion41.jpg",
    category: "Computación",
  },

  {
    id: 42,
    name: "Raspberry PI 5 4GB",
    price: "$149",
    image: "/products/computacion42.jpg",
    category: "Computación",
  },

  {
    id: 43,
    name: "Raspberry PI 4B 8GB",
    price: "$159",
    image: "/products/computacion43.jpg",
    category: "Computación",
  },

  {
    id: 44,
    name: "Raspberry PI 5 8GB",
    price: "$199",
    image: "/products/computacion44.jpg",
    category: "Computación",
  },

  {
    id: 45,
    name: "Raspberry PI 5 16GB",
    price: "$249",
    image: "/products/computacion45.jpg",
    category: "Computación",
  },
];

export default function Store() {
  return (
    <div className="bg-[#050505] min-h-screen text-white pt-32 px-5">

      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-14">

        <p className="text-[#C6A15B] uppercase tracking-[0.3em] text-sm mb-4">
          Premium Store
        </p>

        <h1 className="text-5xl md:text-6xl font-semibold tracking-tight">
          Informática
        </h1>

        <p className="text-white/60 mt-5 text-base max-w-2xl">
          Equipamiento profesional y accesorios premium.
        </p>

      </div>

      {/* PRODUCTS */}
      <div className="max-w-[1700px] mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

        {products.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.25 }}
            className="
              group
              bg-[#0A0A0A]
              rounded-3xl
              overflow-hidden
              transition
            "
          >

            {/* IMAGE */}
            <div className="overflow-hidden">

              <img
                src={item.image}
                alt={item.name}
                className="
                  w-full
                  h-72
                  object-cover
                  group-hover:scale-110
                  transition
                  duration-500
                "
              />

            </div>

            {/* CONTENT */}
            <div className="p-4">

              <p className="text-[#C6A15B] text-xs uppercase tracking-[0.2em] mb-2">
                {item.category}
              </p>

              <h2 className="text-lg font-semibold leading-tight min-h-[60px]">
                {item.name}
              </h2>

              <p className="text-[#C6A15B] text-lg mt-3">
                {item.price}
              </p>

              <button
                className="
                  mt-4
                  w-full
                  py-3
                  rounded-2xl
                  bg-white
                  text-black
                  text-sm
                  font-medium
                  hover:bg-white/90
                  transition
                "
              >
                Agregar al carrito
              </button>

            </div>

          </motion.div>
        ))}

      </div>

    </div>
  );
}