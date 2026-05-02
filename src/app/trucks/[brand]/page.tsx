import { truckData } from "@/data/trucks";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ brand: string }>;
};

export default async function BrandPage({ params }: Props) {
  const { brand: brandSlug } = await params;

  const brand = truckData[brandSlug];

  if (!brand) return notFound();

  return (
    <main className="min-h-screen bg-black text-white px-6 py-12">

      {/* HEADER */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight">
          {brand.name}
        </h1>

        <p className="text-gray-400 mt-3">
          {brand.description}
        </p>
      </div>

      {/* DIVIDER */}
      <div className="my-10 border-t border-gray-800 max-w-5xl mx-auto" />

      {/* MODELS GRID */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {brand.models.map((model) => {
          const modelSlug = model.name.toLowerCase().replace(/\s+/g, "-");

          return (
            <Link
              key={modelSlug}
              href={`/trucks/${brandSlug}/${modelSlug}`}
              className="group relative bg-gradient-to-b from-[#141414] to-[#0a0a0a]
                         border border-gray-800 rounded-2xl p-6
                         hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10
                         transition-all duration-300"
            >

              {/* MODEL NAME */}
              <h2 className="text-lg font-semibold group-hover:text-blue-400 transition">
                {model.name}
              </h2>

              {/* ENGINE */}
              <p className="text-sm text-gray-400 mt-2">
                Engine: {model.engine}
              </p>

              {/* ECU */}
              <p className="text-xs text-gray-500 mt-1">
                ECU: {model.ecu}
              </p>

              {/* CTA */}
              <div className="mt-5 text-xs text-blue-400 font-medium opacity-80 group-hover:opacity-100">
                View ECU Services →
              </div>

              {/* GLOW EFFECT */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition
                              bg-blue-500/5 pointer-events-none" />
            </Link>
          );
        })}

      </div>
    </main>
  );
}