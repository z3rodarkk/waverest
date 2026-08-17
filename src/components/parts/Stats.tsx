"use client"

export default function Stats() {
  const stats = [
    { value: "4", label: "Projects delivered" },
    { value: "3", label: "Years of experience" },
    { value: "5", label: "Languages we communicate natively" },
    { value: "7+", label: "Modern tools in toolkit" },
  ];

  return (
    <section className="py-20 max-lg:py-12 max-sm:py-10 bg-gradient-to-r from-[#0a1628] via-[#0c1f3a] to-[#0a1628] border-y border-cyan-500/10">
      <div className="max-sm:max-w-9/10 mx-auto px-6 max-sm:px-0">
        <div className="flex justify-center items-center gap-15 max-w-7/10 mx-auto max-sm:flex-wrap max-sm:gap-10">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-5xl max-sm:text-4xl max-[300px]:text-base font-extrabold leading-tight bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent mb-2">
                {value}
              </p>
              <p className="text-sm text-slate-400 font-medium uppercase tracking-wider">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
