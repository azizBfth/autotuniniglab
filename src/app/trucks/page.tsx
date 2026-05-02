import Link from "next/link";
import { truckData } from "@/data/trucks";

export default function TrucksPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-12">

      {/* HEADER */}
      <div className="text-center mb-14">
        <h1 className="text-4xl font-bold tracking-tight">
          Truck ECU Diagnostics
        </h1>
        <p className="text-gray-500 mt-3">
          Select a brand to explore models & ECU services
        </p>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 max-w-7xl mx-auto">

        {Object.entries(truckData).map(([slug, brand]) => (
          <Link
            key={slug}
            href={`/trucks/${slug}`}
            className="relative flex items-center justify-center
                       h-20 rounded-xl
                       bg-[#0b0b0b]
                       border border-gray-800
                       hover:border-blue-500
                       hover:scale-[1.03]
                       transition-all duration-200
                       overflow-hidden"
          >

            {/* NAME */}
            <span className="text-xs sm:text-sm font-medium tracking-wide text-gray-200 group-hover:text-blue-400">
              {brand.name}
            </span>

            {/* subtle glow */}
            <div className="absolute inset-0 opacity-0 hover:opacity-100 transition
                            bg-blue-500/5" />
          </Link>
        ))}

      </div>
    </main>
  );
}