function SummaryPoint({ number, title, text }) {
  return (
    <div className="flex gap-4 py-5 border-b border-line last:border-b-0">
      <div className="w-10 h-10 shrink-0 rounded-xl bg-primary-light text-primary text-xs font-bold flex items-center justify-center">
        {String(number).padStart(2, "0")}
      </div>
      <div>
        <p className="font-semibold mb-1">{title}</p>
        <p className="text-sm text-muted">{text}</p>
      </div>
    </div>
  );
}

export default SummaryPoint;