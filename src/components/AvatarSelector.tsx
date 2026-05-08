const avatars = ["A", "B", "C", "D"];

export function AvatarSelector({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {avatars.map((a) => (
        <button key={a} onClick={() => onChange(a)} className={`rounded-2xl border p-3 text-center ${value === a ? "border-[#FF7A00] bg-[#FF8C1A]/10" : "border-[#102A43]/20"}`}>
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#102A43] text-sm font-semibold text-white">{a}</div>
        </button>
      ))}
    </div>
  );
}
