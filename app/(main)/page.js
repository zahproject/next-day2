import Image from "next/image";

export default async function Home() {

  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <section className="text-center mt-10">
      <h1 className="text-4xl font-bold text-pink-600 mb-4">
        Welcome to MySite
      </h1>
      <p className="text-gray-700 text-lg mb-8">
        Discover our amazing products and latest trends.
      </p>

      <div className="flex justify-center">
        <Image
          src="/pic1.jpg"
          alt="banner"
          width={1200}
          height={400}
          className="w-full h-auto rounded-2xl shadow-lg"
        />
      </div>
    </section>
  );
}