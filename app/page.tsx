"use client";

import { motion } from "framer-motion";

export default function Lo$sCorporateWebsite() {

  const services = [
    {
      title: "Installation GPS",
      desc: "Suivi de véhicules, gestion de flotte et sécurité automobile.",
    },
    {
      title: "Vidéosurveillance",
      desc: "Caméras de sécurité intelligentes pour maisons et entreprises.",
    },
    {
      title: "Rénovation & BTP",
      desc: "Travaux modernes de rénovation et solutions bâtiment.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="LOSS CORPORATE"
              className="w-12 h-12 object-contain"
            />

            <div>
              <h1 className="text-2xl font-black tracking-wide text-slate-900">
                LOSS <span className="text-orange-500">CORPORATE</span>
              </h1>

              <p className="text-xs text-slate-500">
                International Solutions & Services
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
            <a href="#services" className="hover:text-orange-500">
              Services
            </a>

            <a href="#contact" className="hover:text-orange-500">
              Contact
            </a>
          </nav>

        </div>
      </header>

      {/* HERO */}
      <section className="bg-gradient-to-r from-slate-900 via-blue-900 to-orange-500 text-white">

        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-10 items-center">

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >

            <div className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm mb-4">
              Entreprise multiservices • Vision internationale
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Construire des solutions modernes et durables.
            </h1>

            <p className="text-lg text-slate-200 mb-6">
              LO$S CORPORATE est spécialisée dans la technologie,
              sécurité, BTP, logistique et formation professionnelle.
            </p>

            <p className="text-sm text-slate-200">
               "LOSS" est une identité.
            </p>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="bg-white/10 backdrop-blur rounded-3xl p-8 border border-white/10 shadow-2xl"
          >

            <div className="grid grid-cols-2 gap-4">

              <div className="bg-white/10 rounded-2xl p-6">
                <h3 className="text-3xl font-bold">+250</h3>
                <p>Projets</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-6">
                <h3 className="text-3xl font-bold">24/7</h3>
                <p>Support</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-6">
                <h3 className="text-3xl font-bold">5+</h3>
                <p>Domaines</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-6">
                <h3 className="text-3xl font-bold">100%</h3>
                <p>Qualité</p>
              </div>

            </div>

          </motion.div>

        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Nos Services
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {services.map((s, i) => (

              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-slate-50 p-8 rounded-3xl border hover:shadow-xl"
              >

                <div className="w-12 h-12 bg-gradient-to-r from-blue-900 to-orange-500 rounded-2xl mb-4"></div>

                <h3 className="text-xl font-bold mb-2">
                  {s.title}
                </h3>

                <p className="text-slate-600">
                  {s.desc}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-slate-900 text-white">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

          <div>

            <h2 className="text-3xl font-bold mb-6">
              Contact & Localisation
            </h2>

            <p>📍 Abidjan, Côte d’Ivoire</p>
            <p>📞 +225 27 22 56 64 35</p>
            <p>📞 +225 07 14 78 27 34</p>
            <p>✉️ contact.corporateloss@gmail.com</p>

          </div>

          <div className="bg-white text-black p-6 rounded-3xl">

            <input
              className="w-full border p-3 mb-3 rounded-xl"
              placeholder="Nom"
            />

            <input
              className="w-full border p-3 mb-3 rounded-xl"
              placeholder="Email"
            />

            <textarea
              className="w-full border p-3 rounded-xl"
              rows={5}
              placeholder="Message"
            ></textarea>

            <button className="mt-3 w-full bg-orange-500 text-white py-3 rounded-xl">
              Envoyer
            </button>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-black text-center text-slate-400 py-6">
        © 2026 LOSS CORPORATE — Tous droits réservés
      </footer>

    </div>
  );
}