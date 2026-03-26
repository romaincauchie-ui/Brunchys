import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Send, CheckCircle } from 'lucide-react';
import Layout from '../components/brunchys/Layout';
import PageHero from '../components/brunchys/PageHero';

const horaires = [
  { day: 'Lundi', hours: '08h – 15h' },
  { day: 'Mardi', hours: '08h – 15h' },
  { day: 'Mercredi', hours: '08h – 15h' },
  { day: 'Jeudi', hours: '08h – 15h' },
  { day: 'Vendredi', hours: '08h – 15h' },
  { day: 'Samedi', hours: '08h – 15h' },
  { day: 'Dimanche', hours: '08h – 15h' },
];

export default function Contact() {
  const [form, setForm] = useState({ prenom: '', nom: '', email: '', telephone: '', sujet: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <Layout>
      <PageHero
        image="https://www.brunchys.be/wp-content/uploads/2024/08/DSC07482.jpg"
        tag="Brunchy's Charleroi"
        title="Info & Contact"
        subtitle="Une question ? Un événement à organiser ? Nous sommes là pour vous."
      />

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-5 gap-16 lg:gap-20">

            {/* Info Column */}
            <div className="lg:col-span-2 space-y-10">
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl font-light text-stone-800 mb-8" style={{ fontFamily: "'Georgia', serif" }}>
                  Retrouvez-nous
                </h2>
                <div className="w-12 h-px bg-amber-700/40 mb-10" />

                <div className="space-y-8">
                  <div className="flex gap-5">
                    <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-stone-500" />
                    </div>
                    <div>
                      <p className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-1">Adresse</p>
                      <p className="text-stone-700 font-light">Place du Manège 3<br />6000 Charleroi</p>
                      <p className="text-stone-400 text-xs mt-1">TVA : BE 078 1781594</p>
                    </div>
                  </div>

                  <div className="flex gap-5">
                    <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4 text-stone-500" />
                    </div>
                    <div>
                      <p className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-1">Téléphone</p>
                      <a href="tel:0488420420" className="text-stone-700 font-light hover:text-stone-900 transition-colors">0488 420 420</a>
                    </div>
                  </div>

                  <div className="flex gap-5">
                    <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 text-stone-500" />
                    </div>
                    <div>
                      <p className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-1">E-mail</p>
                      <a href="mailto:contact@brunchys.be" className="text-stone-700 font-light hover:text-stone-900 transition-colors">contact@brunchys.be</a>
                    </div>
                  </div>

                  <div className="flex gap-5">
                    <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-4 h-4 text-stone-500" />
                    </div>
                    <div>
                      <p className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-2">Horaires</p>
                      <div className="space-y-1">
                        {horaires.map((h) => (
                          <div key={h.day} className="flex justify-between text-sm gap-6">
                            <span className="text-stone-400 font-light">{h.day}</span>
                            <span className="text-stone-600">{h.hours}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-5">
                    <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center flex-shrink-0">
                      <Instagram className="w-4 h-4 text-stone-500" />
                    </div>
                    <div>
                      <p className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-2">Réseaux sociaux</p>
                      <div className="flex items-center gap-4">
                        <a href="https://www.instagram.com/brunchys.be/" target="_blank" rel="noopener noreferrer"
                          className="flex items-center gap-2 text-stone-500 hover:text-stone-800 text-sm font-light transition-colors">
                          <Instagram className="w-4 h-4" /> Instagram
                        </a>
                        <a href="https://www.facebook.com/Brunchys.be" target="_blank" rel="noopener noreferrer"
                          className="flex items-center gap-2 text-stone-500 hover:text-stone-800 text-sm font-light transition-colors">
                          <Facebook className="w-4 h-4" /> Facebook
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Form Column */}
            <motion.div className="lg:col-span-3" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <h2 className="text-3xl font-light text-stone-800 mb-8" style={{ fontFamily: "'Georgia', serif" }}>
                Formulaire de contact
              </h2>
              <div className="w-12 h-px bg-amber-700/40 mb-10" />

              {sent ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-20 text-center">
                  <CheckCircle className="w-14 h-14 text-amber-700 mb-6" />
                  <h3 className="text-2xl font-light text-stone-800 mb-3" style={{ fontFamily: "'Georgia', serif" }}>Message envoyé !</h3>
                  <p className="text-stone-500 font-light">Nous vous répondrons dans les plus brefs délais.</p>
                  <button onClick={() => { setSent(false); setForm({ prenom: '', nom: '', email: '', telephone: '', sujet: '', message: '' }); }}
                    className="mt-8 text-xs tracking-[0.2em] uppercase text-stone-500 hover:text-stone-800 transition-colors border-b border-stone-200 hover:border-stone-500 pb-0.5">
                    Nouveau message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-5">
                    {[
                      { key: 'prenom', label: 'Prénom', type: 'text', required: true },
                      { key: 'nom', label: 'Nom', type: 'text', required: true },
                    ].map((f) => (
                      <div key={f.key}>
                        <label className="block text-xs tracking-[0.2em] uppercase text-stone-400 mb-2">{f.label}</label>
                        <input type={f.type} required={f.required} value={form[f.key]}
                          onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                          className="w-full border-b border-stone-200 focus:border-stone-700 bg-transparent py-3 text-stone-700 text-sm font-light outline-none transition-colors placeholder-stone-300"
                          placeholder={f.label} />
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    {[
                      { key: 'email', label: 'E-mail', type: 'email', required: true },
                      { key: 'telephone', label: 'Téléphone', type: 'tel', required: false },
                    ].map((f) => (
                      <div key={f.key}>
                        <label className="block text-xs tracking-[0.2em] uppercase text-stone-400 mb-2">{f.label}</label>
                        <input type={f.type} required={f.required} value={form[f.key]}
                          onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                          className="w-full border-b border-stone-200 focus:border-stone-700 bg-transparent py-3 text-stone-700 text-sm font-light outline-none transition-colors placeholder-stone-300"
                          placeholder={f.label} />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs tracking-[0.2em] uppercase text-stone-400 mb-2">Sujet</label>
                    <select value={form.sujet} onChange={(e) => setForm({ ...form, sujet: e.target.value })}
                      className="w-full border-b border-stone-200 focus:border-stone-700 bg-transparent py-3 text-stone-700 text-sm font-light outline-none transition-colors">
                      <option value="">Sélectionnez un sujet</option>
                      <option value="reservation">Réservation</option>
                      <option value="b2b">Offre entreprise</option>
                      <option value="event">Événement privé</option>
                      <option value="box">Commande de box</option>
                      <option value="gift">Bon cadeau</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs tracking-[0.2em] uppercase text-stone-400 mb-2">Message</label>
                    <textarea required rows={5} value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full border-b border-stone-200 focus:border-stone-700 bg-transparent py-3 text-stone-700 text-sm font-light outline-none transition-colors resize-none placeholder-stone-300"
                      placeholder="Votre message..." />
                  </div>

                  <button type="submit"
                    className="inline-flex items-center gap-3 px-10 py-4 bg-stone-800 text-white text-xs tracking-[0.25em] uppercase hover:bg-stone-700 transition-colors">
                    <Send className="w-4 h-4" /> Envoyer
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <div className="h-96">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2541.8!2d4.4445!3d50.4105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c2263e6b95e5c7%3A0x0!2sPlace%20du%20Man%C3%A8ge%203%2C%206000%20Charleroi!5e0!3m2!1sfr!2sbe!4v1"
          width="100%" height="100%" style={{ border: 0, filter: 'grayscale(70%) contrast(1.05)' }}
          allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          title="Brunchy's Charleroi" />
      </div>
    </Layout>
  );
}