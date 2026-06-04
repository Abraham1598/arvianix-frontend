type Props = {
  placeholder?: string;
  type?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function Input({ placeholder, type = "text", onChange }: Props) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      onChange={onChange}
      className="
        w-full px-4 py-3 mb-4
        bg-white/5 text-white
        border border-white/10
        rounded-lg
        outline-none
        focus:border-[#C8A24A]
      "
    />
  );
}