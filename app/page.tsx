"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { Typewriter } from "react-simple-typewriter";

export default function LossCorporateWebsite() {

  const services = [
    {
      title: 'Installation GPS',
      desc: 'Suivi de véhicules, gestion de flotte et sécurité automobile.',
    },
    {
      title: 'Vidéosurveillance',
      desc: 'Caméras de sécurité intelligentes pour maisons et entreprises.',
    },
    {
      title: 'Rénovation & BTP',
      desc: 'Travaux modernes de rénovation et solutions bâtiment.',
    },
    {
      title: 'Formation Professionnelle',
      desc: 'Gestion de projet, RH, comptabilité et développement professionnel.',
    },
    {
      title: 'Consulting',
      desc: 'Conseils stratégiques pour améliorer vos performances.',
    },
    {
      title: 'Support Technique',
      desc: 'Assistance rapide et maintenance de vos équipements.',
    },
  ];

  const activities = [
    {
      title: 'TECHNOLOGIE & SÉCURITÉ',
      desc: 'Protection numérique et physique des systèmes, véhicules et domiciles.',
      items: [
        'Sécurité informatique (réseaux, données, systèmes)',
        'Sécurité automobile (GPS, tracking, anti-vol)',
        'Sécurité domicile (caméras, alarmes, surveillance)'
      ]
    },
    {
      title: 'BTP & IMMOBILIER',
      desc: 'Construction, rénovation et gestion immobilière complète.',
      items: [
        'Rénovation et modernisation de bâtiments',
        'Design intérieur et aménagement',
        'Achat et vente de matériels BTP',
        'Mise en relation avec experts qualifiés'
      ]
    },
    {
      title: 'TRANSPORT & LOGISTIQUE',
      desc: 'Gestion de transport et optimisation des déplacements.',
      items: [
        'Transport de personnel et marchandises',
        'Location de véhicules',
        'Gestion de flotte automobile',
        'Import / Export international'
      ]
    },
    {
      title: 'COMMUNICATION & DIGITAL',
      desc: 'Développement de l’image et visibilité des entreprises.',
      items: [
        'Marketing et publicité',
        'Création de sites internet',
        'Branding et design graphique',
        'Couverture médiatique et événements'
      ]
    },
    {
      title: 'GESTION DE PROJET & FORMATION',
      desc: 'Accompagnement stratégique et formation professionnelle.',
      items: [
        'Rédaction de projets et business plan',
        'Analyse et planification de projets',
        'Suivi et gestion de projets',
        'Formations: entrepreneuriat, gestion, sécurité routière'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans scroll-smooth overflow-hidden">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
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
          </motion.div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
            <a href="#services" className="hover:text-orange-500 transition">
              Services
            </a>

            <a href="#activities" className="hover:text-orange-500 transition">
              Activités
            </a>

            <a href="#team" className="hover:text-orange-500 transition">
              Équipe
            </a>

            <a href="#contact" className="hover:text-orange-500 transition">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="bg-orange-500 hover:bg-orange-600 transition text-white px-5 py-3 rounded-2xl font-semibold shadow-lg"
          >
            Contact
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative bg-gradient-to-r from-slate-950 via-blue-950 to-orange-500 text-white">

        <div className="absolute inset-0 opacity-20 bg-[url('/grid.svg')]"></div>

        <div className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-10 items-center relative z-10">

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >

            <div className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm mb-4">
              Entreprise multiservices • Vision internationale
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              <Typewriter
                words={[
                  'Innovation',
                  'Sécurité',
                  'Technologie',
                  'Excellence'
                ]}
                loop={true}
                cursor
                cursorStyle="_"
                typeSpeed={80}
                deleteSpeed={40}
              />
            </h1>

            <p className="text-lg text-slate-200 mb-6 leading-relaxed">
              LOSS CORPORATE est une entreprise spécialisée dans la technologie,
              sécurité, BTP, logistique et formation professionnelle.
            </p>

            <p className="text-sm text-slate-200 mb-8">
              ⚠️ "LOSS" n’est pas une perte en anglais.
              C’est une identité issue du nom <b>Lossahoue</b>.
            </p>

            <div className="flex gap-4 flex-wrap">
              <a
                href="#contact"
                className="bg-orange-500 hover:bg-orange-600 transition px-6 py-4 rounded-2xl font-bold shadow-2xl"
              >
                Demander un devis
              </a>

              <a
                href="#services"
                className="border border-white/20 hover:bg-white/10 transition px-6 py-4 rounded-2xl"
              >
                Découvrir
              </a>
            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border border-white/10 shadow-2xl"
          >

            <div className="grid grid-cols-2 gap-4">

              <div className="bg-white/10 rounded-2xl p-6">
                <h3 className="text-4xl font-bold">
                  <CountUp end={250} duration={4} />+
                </h3>
                <p>Projets</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-6">
                <h3 className="text-4xl font-bold">24/7</h3>
                <p>Support</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-6">
                <h3 className="text-4xl font-bold">
                  <CountUp end={5} duration={3} />+
                </h3>
                <p>Domaines</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-6">
                <h3 className="text-4xl font-bold">100%</h3>
                <p>Qualité</p>
              </div>

            </div>

          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl font-black text-center mb-14"
          >
            Nos Services
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">

            {services.map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-slate-50 p-8 rounded-3xl border hover:shadow-2xl transition duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-r from-blue-900 to-orange-500 rounded-2xl mb-6"></div>

                <h3 className="text-2xl font-bold mb-3">
                  {s.title}
                </h3>

                <p className="text-slate-600 leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section id="activities" className="py-24 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-black text-center mb-14">
            Nos Activités
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {activities.map((a, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="bg-white p-8 rounded-3xl shadow-xl border"
              >
                <h3 className="text-2xl font-bold mb-3">
                  {a.title}
                </h3>

                <p className="mb-4 text-slate-600">
                  {a.desc}
                </p>

                <ul className="list-disc pl-5 text-slate-700 space-y-2">
                  {a.items.map((it, j) => (
                    <li key={j}>{it}</li>
                  ))}
                </ul>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* TEAM */}
      <section id="team" className="py-24 bg-white">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-5xl font-black mb-6">
            Notre Équipe
          </h2>

          <p className="text-slate-600 leading-relaxed text-lg">
            Nous sommes une équipe composée d’ingénieurs,
            développeurs, experts sécurité, techniciens et consultants.
            Notre mission est de fournir des solutions modernes,
            fiables et adaptées aux standards internationaux.
          </p>

        </div>

      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-slate-950 text-white">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

          <div>

            <h2 className="text-4xl font-black mb-6">
              Contact & Localisation
            </h2>

            <div className="space-y-4 text-slate-300 text-lg">
              <p>📍 Abidjan,Abatta carrefour BCEAO Côte d’Ivoire</p>
              <p>📞 +225 27 22 56 64 35</p>
              <p>✉️ contact.corporateloss@gmail.com</p>
              <p>🌍 www.losscorporate.com</p>
            </div>

          </div>

          <div className="bg-white text-black p-8 rounded-3xl shadow-2xl">

            <input
              className="w-full border p-4 mb-4 rounded-2xl"
              placeholder="Nom"
            />

            <input
              className="w-full border p-4 mb-4 rounded-2xl"
              placeholder="Email"
            />

            <textarea
              className="w-full border p-4 rounded-2xl"
              rows={5}
              placeholder="Message"
            ></textarea>

            <button className="mt-4 w-full bg-orange-500 hover:bg-orange-600 transition text-white py-4 rounded-2xl font-bold">
              Envoyer
            </button>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-black text-center text-slate-400 py-8">
        © 2026 LOSS CORPORATE — Tous droits réservés
      </footer>

    </div>
  );
}
