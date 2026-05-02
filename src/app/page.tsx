import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-black text-white">

      {/* HERO SECTION */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-28 overflow-hidden">

        {/* Glow background */}
        <div className="absolute w-[600px] h-[600px] bg-blue-600 blur-[200px] opacity-20 rounded-full top-[-200px]" />

        <div className="text-sm tracking-[0.3em] text-gray-400 uppercase">
          Truck ECU Diagnostics & Optimization
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight">
          Heavy Truck <br />
          ECU Solutions
        </h1>

        <p className="text-gray-400 mt-6 max-w-2xl">
          Advanced ECU diagnostics, performance optimization, fault analysis,
          fuel efficiency tuning for commercial trucks & fleets.
        </p>

        <div className="flex gap-4 mt-10">
          <Link
            href="/contact"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold"
          >
            Get Diagnostic Quote
          </Link>

          <Link
            href="/services"
            className="border border-gray-700 px-6 py-3 rounded-xl hover:bg-white hover:text-black transition"
          >
            Our Services
          </Link>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Truck ECU Services
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {[
            {
              title: "ECU Diagnostics",
              desc: "Full diagnostic analysis of heavy truck ECU systems",
            },
            {
              title: "Performance Optimization",
              desc: "Improve torque, power & efficiency safely",
            },
            {
              title: "Fault Code Analysis",
              desc: "Detect and resolve ECU error codes",
            },
            {
              title: "Fuel Efficiency Tuning",
              desc: "Reduce fuel consumption for fleets",
            },
            {
              title: "AdBlue Systems",
              desc: "Diagnostics & optimization of AdBlue systems",
            },
            {
              title: "Engine Calibration",
              desc: "Professional ECU calibration for trucks",
            },
          ].map((s, i) => (
            <div
              key={i}
              className="bg-[#111] border border-gray-800 p-6 rounded-2xl hover:border-blue-600 transition"
            >
              <h3 className="text-xl font-semibold mb-2">
                {s.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TRUCK BRANDS */}
      <section className="px-6 py-20 bg-[#0a0a0a]">
        <h2 className="text-3xl font-bold text-center mb-12">
          Supported Truck Brands
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-gray-400">

          {[
            "Caterpillar",
            "Volvo Trucks",
            "Scania",
            "MAN",
            "Mercedes Trucks",
            "Renault Trucks",
            "DAF",
            "Iveco",
          ].map((b) => (
            <div
              key={b}
              className="p-6 border border-gray-800 rounded-xl hover:border-blue-600 transition"
            >
              {b}
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-6 py-24 text-center bg-gradient-to-b from-black to-[#0a0a0a]">

        <h2 className="text-4xl font-bold">
          Optimize Your Truck Fleet Today
        </h2>

        <p className="text-gray-400 mt-4">
          Professional ECU diagnostics & performance tuning for heavy-duty engines
        </p>

        <Link
          href="/contact"
          className="mt-8 inline-block bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold"
        >
          Request Diagnostic Service
        </Link>

      </section>

    </main>
  );
}