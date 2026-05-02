import { truckData } from "@/data/trucks";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    brand: string;
    model: string;
  }>;
};

export default async function ModelPage({ params }: Props) {
  const { brand, model } = await params;

  const brandData = truckData[brand];
  if (!brandData) return notFound();

  const modelData = brandData.models.find(
    (m) => m.name.toLowerCase().replace(/\s+/g, "-") === model
  );

  if (!modelData) return notFound();

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">

      <h1 className="text-4xl font-bold">{modelData.name}</h1>

      <p className="text-gray-400 mt-2">
        Engine: {modelData.engine} | ECU: {modelData.ecu}
      </p>

      {/* SERVICES */}
      <div className="mt-10 grid sm:grid-cols-2 gap-4">

        {modelData.services.map((service, i) => (
          <div
            key={i}
            className="bg-[#111] border border-gray-800 rounded-xl p-4 flex justify-between"
          >
            <span>{service.name}</span>

            {service.price && (
              <span className="text-blue-400 font-semibold">
                €{service.price}
              </span>
            )}
          </div>
        ))}

      </div>

    </main>
  );
}