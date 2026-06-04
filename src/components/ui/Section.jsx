export default function Section({ children, className = "" }) {
  return (
    <section
      className={`bg-[#050505] text-white py-28 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {children}
      </div>
    </section>
  );
}