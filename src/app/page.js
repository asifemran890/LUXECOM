import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import CategoryGrid from "@/components/home/CategoryGrid";
import FeaturedProducts from "@/components/product/FeaturedProducts";
// import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <CartDrawer />
      <Hero />
      <CategoryGrid />
      <FeaturedProducts />
      
      {/* Newsletter / CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto glass rounded-3xl p-12 md:p-20 text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/10 rounded-full blur-3xl -ml-32 -mb-32" />
          
          <div className="space-y-4 relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold">Join the Luxe Circle</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Get 15% off your first order and stay updated with our latest collections and exclusive offers.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto relative z-10">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-6 py-4 rounded-xl border border-border bg-background focus:ring-2 ring-primary outline-none transition-all"
            />
            <button className="px-8 py-4 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
              Subscribe
            </button>
          </div>
          
          <p className="text-xs text-slate-500 relative z-10">
            By subscribing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </section>

      {/* <Footer /> */}
    </main>
  );
}
