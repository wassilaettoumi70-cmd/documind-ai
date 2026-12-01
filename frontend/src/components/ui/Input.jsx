function Input({ label, ...props }) {
  return (
    <label className="block mb-4">
      <span className="block text-sm font-semibold mb-2">{label}</span>
      <input
        {...props}
        className="w-full border border-line rounded-xl px-4 py-3 text-sm outline-none bg-surface focus:border-primary"
      />
    </label>
  );
}

export default Input;