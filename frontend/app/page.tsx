import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <header className="bg-white shadow-md">
        <nav className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <h1 className="text-2xl font-bold text-indigo-600">CutInQ</h1>
          <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition">
            Join Waitlist
          </button>
        </nav>
      </header>

      <main className="flex-grow">
        {/* Hero */}
        <section className="text-center py-16 px-6">
          <h2 className="text-4xl font-extrabold text-gray-900">
            No more waiting at the barber shop ✂️
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            CutInQ lets you join barber queues in real-time, check your spot
            live, and register instantly with a QR scan. Save time, skip the
            wait.
          </p>
          <div className="mt-6 flex gap-4 justify-center">
            <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl shadow hover:bg-indigo-700">
              Try Demo
            </button>
            <button className="px-6 py-3 bg-gray-200 rounded-xl shadow hover:bg-gray-300">
              Learn More
            </button>
          </div>
        </section>

        {/* Features */}
        <section className="bg-gray-50 py-12 px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-white shadow rounded-xl">
              <h3 className="text-xl font-bold text-indigo-600">
                📱 Real-time Queue
              </h3>
              <p className="mt-2 text-gray-600">
                See your live position while waiting.
              </p>
            </div>
            <div className="p-6 bg-white shadow rounded-xl">
              <h3 className="text-xl font-bold text-indigo-600">
                🔗 QR Registration
              </h3>
              <p className="mt-2 text-gray-600">
                Scan and join the queue instantly.
              </p>
            </div>
            <div className="p-6 bg-white shadow rounded-xl">
              <h3 className="text-xl font-bold text-indigo-600">
                💈 Barber Dashboard
              </h3>
              <p className="mt-2 text-gray-600">
                Barbers manage queues in real time.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center py-16">
          <h3 className="text-2xl font-bold text-gray-800">
            Be the first to try CutInQ
          </h3>
          <p className="mt-2 text-gray-600">
            Join our early access waitlist today.
          </p>
          <form className="mt-6 flex justify-center gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="px-4 py-3 border rounded-xl w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
            >
              Join Waitlist
            </button>
          </form>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} CutInQ. All rights reserved.
      </footer>
    </div>
  );
}
