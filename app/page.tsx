import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-800">

      {/* HERO */}
        <section className="bg-slate-900 text-white py-10 px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Smart Inventory Management
          </h1>
          <p className="text-lg mb-4 max-w-xl mx-auto">
            Track stock, manage products, and grow your business with ease.
          </p>
          <p className="text-sm text-slate-300 max-w-lg mx-auto mb-5 text-white">
            Once you access your dashboard, start adding products to ensure your data, values, and graphs are accurately displayed. When no data is available, the system will automatically show zero, maintaining a clean and consistent overview.
          </p>
      
        <div className="flex justify-center gap-4">
          <button className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg">
            <a href="/dashboard" className="text-white no-underline">
              Get Started
            </a>
          </button>
          <button className="border border-white px-6 py-3 rounded-lg">
            <a href="/dashboard" className="text-white no-underline">
              Learn More
            </a>
          </button>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-12 flex justify-center">
          <Image
            src="/dashboard.png" // put your image in /public
            alt="Inventory Dashboard"
            width={900}
            height={500}
            className="rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">Features</h2>

        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-semibold mb-2">
              Real-time Tracking
            </h3>
            <p>Always know what’s in stock instantly.</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">
              Secure Access & Authentication
            </h3>
            <p>
              Your data is protected with strong security and flexible login options,
              including email/password and social sign-ins like Google and other platforms.
              We use modern authentication methods to keep your account safe at all times.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">
              Reports & Analytics
            </h3>
            <p>Make better decisions with clear insights.</p>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-gray-100 py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Why Choose Our System?
        </h2>
        <p className="max-w-2xl mx-auto text-lg">
          Reduce errors, save time, and take full control of your inventory
          with a simple and powerful platform designed for modern businesses.
        </p>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Start Managing Smarter Today
        </h2>
        <p className="mb-6">
          Join businesses already improving their inventory workflow.
        </p>
        <button className="bg-green-500 hover:bg-green-600 px-8 py-3 rounded-lg">
          <a href="/dashboard" className="text-white no-underline">
            Start Free Trial
          </a>
        </button>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-white py-6 text-center">
        <p>© 2026 Inventory System. All rights reserved.</p>
      </footer>

    </main>
  );
}