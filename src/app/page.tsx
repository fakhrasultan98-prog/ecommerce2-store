export default function Home() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-pink-50 to-white flex items-center justify-center relative overflow-hidden">
      {/* Decorative abstract shapes */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply opacity-30 animate-pulse"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply opacity-30 animate-pulse"></div>

      <div className="relative z-10 flex flex-col-reverse md:flex-row items-center justify-between max-w-6xl px-4 gap-8">
        {/* Text content */}
        <div className="text-center md:text-left max-w-xl">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight drop-shadow-lg">
            Nooré Hijab & Abaya
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-600 tracking-wide">
            Discover premium modest wear for elegant Muslim women. Quality, style, and grace in every piece.
          </p>

          <a
            href="/products"
            className="mt-8 inline-block px-8 py-4 bg-black text-white font-semibold rounded-full shadow-lg hover:scale-105 hover:shadow-xl transition-transform duration-300"
          >
            Shop Collection
          </a>

          <p className="mt-6 text-gray-400 italic text-sm">
            Timeless elegance. Everyday comfort.
          </p>
        </div>

        {/* Hero Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="/Noor.jpeg" // ✅ place your hero image in /public folder
            alt="Hijab & Abaya Collection"
            className="rounded-xl shadow-2xl w-full object-cover max-w-md hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </section>
  );
}
