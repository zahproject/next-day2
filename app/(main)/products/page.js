import Image from "next/image";
import products from "@/app/data/products";

export default async function Products() {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <section className="py-10 px-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-8 text-pink-600">
        Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-md rounded-xl p-4 text-center hover:scale-105 transition-transform"
          >
            <Image
              src={product.image}
              alt={product.name}
              width={300}
              height={200}
              className="rounded-lg mx-auto"
            />

            <h2 className="text-lg font-semibold mt-4">{product.name}</h2>
            <p className="text-pink-600 font-bold">{product.price}</p>

            <a
              href={`/products/${product.id}`}
              className="mt-3 inline-block bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600"
            >
              View Details
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}