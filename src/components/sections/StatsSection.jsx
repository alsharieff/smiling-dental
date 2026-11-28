export default function StatsSection() {
  const stats = [
    { num: "2,400+", label: "Happy Patients" },
    { num: "12+", label: "Years Experience" },
    { num: "5", label: "Expert Dentists" },
    { num: "98%", label: "Satisfaction Rate" },
  ];

  return (
    <section className="border-b border-gray-200 bg-white py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 divide-x divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm md:grid-cols-4 md:divide-y-0">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center p-7 text-center transition hover:bg-dental-50/70"
            >
              <span className="font-serif text-3xl font-bold text-dental-500 sm:text-4xl">
                {stat.num}
              </span>
              <span className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
