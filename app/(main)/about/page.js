export default async function About() {

  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <section className="max-w-3xl mx-auto text-center mt-16 px-6">
      <h1 className="text-4xl font-bold text-pink-600 mb-4">About Us</h1>
      <p className="text-gray-700 text-lg mb-6 leading-relaxed">
        Welcome to <span className="font-semibold text-pink-600">MySite</span> — 
        where you get amazing web design and experiment with modern web tools like 
        <span className="font-semibold"> Next.js</span> and 
        <span className="font-semibold"> Tailwind CSS</span>.
      </p>

      <p className="text-gray-600 mb-6 leading-relaxed">
        Our goal is simple: to create clean, responsive, and easy-to-use web pages 
        while improving our skills with every line of code we write.
      </p>

      <div className="bg-pink-50 rounded-xl py-6 px-4 shadow-inner">
        <h2 className="text-2xl font-semibold text-pink-700 mb-2">💡 What We Believe</h2>
        <p className="text-gray-600">
          Learning by doing is the best way to grow as a developer — 
          and this site is one small step in that journey.
        </p>
      </div>
    </section>
  );
}