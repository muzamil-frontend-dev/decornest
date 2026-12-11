import Image from "next/image";
import Link from "next/link";
import { fetchSpaces } from "@/app/lib/data";

export default async function ShopByRoom() {
  const spaces = await fetchSpaces();

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Shop by Room</h2>
          <p className="text-gray-600 text-lg">Find furniture perfect for every space in your home</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {spaces.map((space) => (
            <Link
              key={space.id}
              href={`/products?space=${space.slug}`}
              className="group"
            >
              <div className="relative h-80 rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 bg-white">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70 z-10" />
                <Image
                  src={space.image || '/products/modern-sofa.jpeg'}
                  alt={space.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-center">
                  <h3 className="text-white text-2xl font-bold mb-2">
                    {space.name}
                  </h3>
                  {space.description && (
                    <p className="text-gray-200 text-sm mb-3">
                      {space.description}
                    </p>
                  )}
                  <span className="inline-block text-white text-sm font-semibold border-b-2 border-white group-hover:border-blue-400 transition-colors">
                    Explore →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
