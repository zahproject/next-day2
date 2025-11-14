export default async function Contact() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
    return (
      <section className="max-w-md mx-auto mt-10 bg-white p-6 shadow-md rounded-xl">
        <h1 className="text-2xl font-semibold text-pink-600 mb-4 text-center">Contact Us</h1>
        <p className="text-gray-700 text-center mb-4">We’d love to hear from you!</p>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border rounded-lg px-4 py-2 h-24 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <button
            type="submit"
            className="w-full bg-pink-600 text-white font-semibold py-2 rounded-lg hover:bg-pink-700 transition"
          >
            Send Message
          </button>
        </form>
      </section>
    );
  }