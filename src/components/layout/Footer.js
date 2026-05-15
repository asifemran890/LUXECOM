import Link from "next/link";
import { Facebook, Instagram, Twitter, Mail, ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 md:col-span-1 space-y-6">
            <Link href="/" className="text-2xl font-bold tracking-tight text-white">
              LUXE<span className="text-primary">COM</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Redefining luxury shopping with a curated selection of premium goods. Excellence in every detail.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <button key={i} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              {["Shop All", "New Arrivals", "Best Sellers", "Sale"].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm">
              {["Order Tracking", "Shipping Policy", "Returns & Exchanges", "FAQ"].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <div className="flex bg-slate-800 rounded-xl p-1.5 focus-within:ring-2 ring-primary transition-all">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent border-none focus:ring-0 text-sm px-4 py-2 w-full"
              />
              <button className="bg-primary text-white p-2 rounded-lg hover:bg-primary-dark transition-all">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-10 flex flex-col md:row items-center justify-between gap-6">
          <p className="text-xs">
            © 2024 LuxeCommerce. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms of Service</Link>
            <Link href="#" className="hover:text-white">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
