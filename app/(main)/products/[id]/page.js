// import ProductOverview from "@/components/products/ProductOverview";

// async function getSingleProduct(id) {
//   const res = await fetch(`https://fakestoreapi.com/products/${id}`);
//   return res.json();
// }


// async function getAllProducts() {
//   const res = await fetch(`https://fakestoreapi.com/products`);
//   return res.json();
// }


// export async function generateStaticParams() {
//   const products = await getAllProducts();

//   return products.map((product) => ({
//     id: product.id.toString(),
//   }));
// }

// export default async function ProductDetailsPage({ params }) {
//   const product = await getSingleProduct(params.id);

//   return <ProductOverview product={product} />;
// }

import products from "@/app/data/products";
import Image from "next/image";

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id.toString(),
  }));
}

export default async function ProductDetailsPage({ params }) {
  const id = Number(params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return <h1>Product Not Found</h1>;
  }

  return (
    <section className="py-10 px-6">
      <div className="max-w-xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={300}
          className="rounded-lg mx-auto"
        />

        <h1 className="text-2xl font-bold mt-4 text-center">
          {product.name}
        </h1>

        <p className="text-pink-600 text-center font-semibold text-lg">
          {product.price}
        </p>

        <p className="mt-4 text-gray-700 text-center">
          {product.description}
        </p>
      </div>
    </section>
  );
}

// ////////////////////////////////////////////////////////////
// import Image from "next/image";
// import { products } from "@/components/products/ProductData";

// export default function ProductDetails({ params }) {
//   const id = Number(params.id);
//   const product = products.find((p) => p.id === id);

//   if (!product) {
//     return (
//       <div className="text-center mt-20">
//         <h1 className="text-3xl font-bold text-red-600">Product Not Found</h1>
//       </div>
//     );
//   }

//   return (
//     <section className="max-w-2xl mx-auto mt-10 text-center">
//       <Image
//         src={product.image}
//         alt={product.name}
//         width={500}
//         height={300}
//         className="rounded-xl mx-auto"
//       />

//       <h1 className="text-3xl font-bold mt-6">{product.name}</h1>
//       <p className="text-pink-600 text-xl mt-2">{product.price}</p>

//       <p className="text-gray-600 mt-4">{product.description}</p>
//     </section>
//   );
// }