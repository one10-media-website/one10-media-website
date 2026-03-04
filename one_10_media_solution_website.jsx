import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import emailjs from "@emailjs/browser";

export default function One10MediaWebsite() {
  const [isOpen, setIsOpen] = useState(false);
  const [activePage, setActivePage] = useState<"home" | "privacy" | "terms">("home");

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        e.currentTarget,
        "YOUR_PUBLIC_KEY"
      )
      .then(
        () => {
          alert("Message sent successfully!");
        },
        () => {
          alert("Failed to send message. Please try again.");
        }
      );

    e.currentTarget.reset();
  };

  if (activePage === "privacy") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8">
        <button
          onClick={() => setActivePage("home")}
          className="mb-6 px-4 py-2 bg-indigo-600 rounded-xl"
        >
          ← Back to Home
        </button>
        <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
        <div className="space-y-4 text-gray-300 max-w-4xl">
          <p>
            One10 Media Solution respects your privacy and is committed to
            protecting your personal data.
          </p>
          <p>
            We collect information such as name and email only for communication
            and marketing purposes.
          </p>
          <p>
            We do not sell or share your data with third parties without
            consent.
          </p>
          <p>
            All email campaigns comply with GDPR and CAN-SPAM regulations.
          </p>
        </div>
      </div>
    );
  }

  if (activePage === "terms") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8">
        <button
          onClick={() => setActivePage("home")}
          className="mb-6 px-4 py-2 bg-indigo-600 rounded-xl"
        >
          ← Back to Home
        </button>
        <h1 className="text-4xl font-bold mb-6">Terms & Conditions</h1>
        <div className="space-y-4 text-gray-300 max-w-4xl">
          <p>
            By using our services, you agree to comply with applicable laws and
            marketing regulations.
          </p>
          <p>
            We reserve the right to modify services or policies at any time.
          </p>
          <p>
            Affiliate campaign performance may vary based on traffic quality
            and market conditions.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="font-sans scroll-smooth bg-slate-50 text-slate-800">
      {/* Navbar */}
      <header className="fixed w-full backdrop-blur-md bg-white/70 border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <img
              src="/logo.jpeg"
              alt="One10 Media Solution Logo"
              className="h-12 w-auto object-contain"
            />
          </div>

          <nav className="hidden md:flex space-x-8 font-medium">
            <button onClick={() => scrollToSection("home")} className="hover:text-indigo-600">Home</button>
            <button onClick={() => scrollToSection("about")} className="hover:text-indigo-600">About</button>
            <button onClick={() => scrollToSection("services")} className="hover:text-indigo-600">Services</button>
            <button onClick={() => scrollToSection("contact")} className="hover:text-indigo-600">Contact</button>
          </nav>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden bg-white px-6 pb-6 space-y-4">
            <button onClick={() => scrollToSection("home")} className="block w-full text-left">Home</button>
            <button onClick={() => scrollToSection("about")} className="block w-full text-left">About</button>
            <button onClick={() => scrollToSection("services")} className="block w-full text-left">Services</button>
            <button onClick={() => scrollToSection("contact")} className="block w-full text-left">Contact</button>
          </div>
        )}
      </header>

      {/* Hero */}
      <section
        id="home"
        className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 via-blue-600 to-purple-700 text-white text-center px-6"
      >
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Scaling Brands Through Performance Email Marketing
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            Data-driven affiliate publishing, premium traffic monetization,
            and high-converting digital campaigns.
          </p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Why Choose One10 Media?</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Enterprise Email Infrastructure",
              "AI-Based Audience Targeting",
              "Advanced Affiliate Monetization",
              "Global Traffic Network",
              "Real-Time Campaign Optimization",
              "Full Compliance & Brand Safety",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition duration-300"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-slate-100 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Our Core Services</h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[{
              title: "Email Marketing",
              desc: "High-volume campaigns, automation flows, segmentation & deliverability optimization."
            },{
              title: "Affiliate Publishing",
              desc: "CPC, CPL & CPA monetization strategies with premium traffic sources."
            },{
              title: "Lead Generation",
              desc: "Finance, eCommerce & global vertical targeting with performance focus."
            }].map((service, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-lg hover:-translate-y-2 transition duration-300">
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-10">Contact Us</h2>

          <form onSubmit={handleSubmit} className="space-y-6 bg-white p-10 rounded-3xl shadow-2xl">
            <input type="text" name="user_name" placeholder="Your Name" required className="w-full p-4 border rounded-xl" />
            <input type="email" name="user_email" placeholder="Your Email" required className="w-full p-4 border rounded-xl" />
            <textarea name="message" placeholder="Your Message" required className="w-full p-4 border rounded-xl h-32" />
            <button type="submit" className="w-full bg-indigo-600 text-white p-4 rounded-xl hover:bg-indigo-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-gray-300 text-center py-10">
        <div className="space-x-6 mb-4">
          <button onClick={() => setActivePage("privacy")} className="hover:text-white">Privacy Policy</button>
          <button onClick={() => setActivePage("terms")} className="hover:text-white">Terms & Conditions</button>
        </div>
        <p>© {new Date().getFullYear()} One10 Media Solution. All rights reserved.</p>
      </footer>
    </div>
  );
}
