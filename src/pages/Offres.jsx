import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Building2, Heart, ShoppingBag, Check, ArrowRight } from 'lucide-react';
import Layout from '../components/brunchys/Layout';
import PageHero from '../components/brunchys/PageHero';

const tabs = [
  { id: 'b2b', label: 'B2B / Entreprises', icon: Building2 },
  { id: 'events', label: 'Événements Privés', icon: Heart },
  { id: 'boxes', label: 'Box à Emporter', icon: ShoppingBag },
];

const b2bFormulas = [
  {
    name: 'Team Breakfast',
    tag: 'Idéal pour réunions matinales',
    price: 'dès 12€ / pers.',
    description: 'Un petit-déjeuner soigné pour lancer la journée en équipe. Viennoiseries fraîches, jus, boissons chaudes, fruits.',
    includes: [
      'Assortiment de viennoiseries',
      'Plateau de fruits frais',
      "Jus d'orange pressé",
      'Café, thé, chocolat chaud',
      'Livraison dans vos locaux',
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07431.jpg',
  },
  {
    name: 'Meeting Brunch',
    tag: 'Idéal pour team meetings / midday',
    price: 'dès 20€ / pers.',
    description: 'Un brunch complet livré dans vos bureaux pour les réunions en journée. Sucré & salé, équilibré et généreux.',
    includes: [
      'Sélection sucrée & salée',
      'Sandwichs et wraps maison',
      'Smoothies & jus',
      'Desserts & finger food',
      'Vaisselle recyclable incluse',
      'Livraison dans vos locaux',
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07453.jpg',
    featured: true,
  },
  {
    name: 'Teambuilding Package',
    tag: 'Sur mesure',
    price: 'Sur devis',
    description: "Un buffet convivial et personnalisé pour vos événements d'entreprise, séminaires ou teambuildings. Formule adaptée à votre budget et à votre équipe.",
    includes: [
      'Menu entièrement personnalisable',
      "Buffet ou service à l'assiette",
      'Livraison + installation',
      'Personnel de service (option)',
      'Devis sous 24h',
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07507.jpg',
  },
];

const eventFormulas = [
  {
    name: 'Formule Essentielle',
    tag: 'Budget accessible',
    price: 'dès 18€ / pers.',
    description: 'Un buffet élégant et généreux pour célébrer en toute simplicité.',
    includes: [
      'Buffet sucré & salé',
      'Viennoiseries & finger food',
      'Jus & boissons fraîches',
      'Décoration de base',
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07426.jpg',
    occasions: ['Anniversaire', 'Réunion famille', 'Baby shower'],
  },
  {
    name: 'Formule Prestige',
    tag: 'La plus populaire',
    price: 'dès 30€ / pers.',
    description: 'Une expérience gastronomique et festive pour vos grandes occasions.',
    includes: [
      'Buffet complet premium',
      'Cocktails sans alcool maison',
      'Planche antipasti',
      'Desserts personnalisés',
      'Service & livraison inclus',
      'Options décoration',
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07465.jpg',
    featured: true,
    occasions: ['EVJF', 'Gender Reveal', 'Anniversaire prestige', 'Baby shower'],
  },
  {
    name: 'Formule Sur-Mesure',
    tag: 'Entièrement personnalisé',
    price: 'Sur devis',
    description: 'Vous avez une idée précise ? Nous créons votre buffet de A à Z selon vos envies et votre budget.',
    includes: [
      'Consultation personnalisée',
      'Menu 100% sur mesure',
      'Thème & décoration personnalisés',
      'Devis sous 48h',
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07502.jpg',
    occasions: ["Tout type d'événement"],
  },
];

const boxes = [
  {
    name: 'Box Petit-Déjeuner',
    price: 'dès 15€ / box',
    description: 'Tout le nécessaire pour un petit-déjeuner gourmand à la maison ou au bureau. Croissant, pain, confiture, beurre, jus, café.',
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07431.jpg',
    contents: ['Croissant & pain artisanal', 'Confiture & beurre', 'Jus pressé 25cl', 'Café moulu ou sachet thé', 'Fruit frais'],
    sizes: ['1 pers.', '2 pers.', '4 pers.'],
  },
  {
    name: 'Box Brunch',
    price: 'dès 25€ / box',
    description: 'Le brunch complet à emporter — sucré et salé réunis dans une belle box pour profiter chez soi ou partager.',
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07457.jpg',
    contents: ['Viennoiseries assortiment', 'Œufs en cocotte (option)', 'Salade de fruits frais', 'Smoothie 25cl', 'Mini dessert maison'],
    sizes: ['2 pers.', '4 pers.', '6 pers.'],
    featured: true,
  },
  {
    name: 'Box Antipasti',
    price: 'dès 22€ / box',
    description: "Une planche à partager inspirée des saveurs méditerranéennes — parfaite pour l'apéro ou un lunch entre amis.",
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07463.jpg',
    contents: ['Charcuterie sélectionnée', 'Fromages artisanaux', 'Olives & pickles', 'Pain artisanal & crackers', 'Houmous & trempettes'],
    sizes: ['2 pers.', '4 pers.', '6 pers.'],
  },
];

function FormulaCard({ item, type }) {
  const isEvent = type === 'events';
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`relative overflow-hidden rounded-2xl flex flex-col ${item.featured ? 'ring-2 ring-amber-700/30' : 'border border-stone-100'}`}
    >
      {item.featured && (
        <div className="absolute top-4 right-4 z-10 bg-amber-800 text-white text-xs tracking-[0.2em] uppercase px-3 py-1">
          Populaire
        </div>
      )}
      <div className="overflow-hidden h-52">
        <img src={item.img} alt={item.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
      </div>
      <div className="p-7 flex flex-col flex-1">
        <span className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-1">{item.tag}</span>
        <h3 className="text-xl font-medium text-stone-800 mb-1" style={{ fontFamily: "'Georgia', serif" }}>{item.name}</h3>
        <p className="text-amber-800 font-medium text-sm mb-4">{item.price}</p>
        <p className="text-stone-500 text-sm font-light leading-relaxed mb-6">{item.description}</p>
        {isEvent && item.occasions && (
          <div className="flex flex-wrap gap-2 mb-6">
            {item.occasions.map((o, i) => (
              <span key={i} className="text-xs bg-stone-100 text-stone-600 px-3 py-1">{o}</span>
            ))}
          </div>
        )}
        <ul className="space-y-2 mb-8 flex-1">
          {item.includes.map((inc, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-stone-500 font-light">
              <Check className="w-3.5 h-3.5 text-amber-700 flex-shrink-0" />
              {inc}
            </li>
          ))}
        </ul>
        <Link to="/Contact"
          className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#7a4f3a] text-white text-xs tracking-[0.2em] uppercase hover:bg-[#5e3a28] transition-colors">
          Demander un devis <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}

function BoxCard({ box }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`relative overflow-hidden rounded-2xl flex flex-col ${box.featured ? 'ring-2 ring-amber-700/30' : 'border border-stone-100'}`}
    >
      {box.featured && (
        <div className="absolute top-4 right-4 z-10 bg-amber-800 text-white text-xs tracking-[0.2em] uppercase px-3 py-1">
          Best-seller
        </div>
      )}
      <div className="overflow-hidden h-52">
        <img src={box.img} alt={box.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
      </div>
      <div className="p-7 flex flex-col flex-1">
        <h3 className="text-xl font-medium text-stone-800 mb-1" style={{ fontFamily: "'Georgia', serif" }}>{box.name}</h3>
        <p className="text-amber-800 font-medium text-sm mb-4">{box.price}</p>
        <p className="text-stone-500 text-sm font-light leading-relaxed mb-5">{box.description}</p>
        <ul className="space-y-2 mb-5 flex-1">
          {box.contents.map((c, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-stone-500 font-light">
              <Check className="w-3.5 h-3.5 text-amber-700 flex-shrink-0" />{c}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 mb-6">
          <span className="text-xs text-stone-400 uppercase tracking-wider">Formats :</span>
          {box.sizes.map((s, i) => (
            <span key={i} className="text-xs bg-stone-100 text-stone-600 px-3 py-1">{s}</span>
          ))}
        </div>
        <Link to="/Contact"
          className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#7a4f3a] text-white text-xs tracking-[0.2em] uppercase hover:bg-[#5e3a28] transition-colors">
          Commander <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}

export default function Offres() {
  const [activeTab, setActiveTab] = useState('b2b');

  return (
    <Layout>
      <PageHero
        image="https://www.brunchys.be/wp-content/uploads/2024/08/DSC07453.jpg"
        tag="Brunchy's"
        title="Nos Offres"
        subtitle="Solutions entreprises, événements privés et box à emporter — pour chaque occasion."
      />

      {/* Tabs */}
      <div className="bg-white border-b border-stone-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-wrap">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-5 text-xs tracking-[0.2em] uppercase whitespace-nowrap border-b-2 transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'border-stone-800 text-stone-900 font-medium'
                      : 'border-transparent text-stone-400 hover:text-stone-700'
                  }`}>
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          {/* B2B */}
          {activeTab === 'b2b' && (
            <motion.div key="b2b" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
              <div className="text-center mb-14">
                <span className="text-xs tracking-[0.4em] uppercase text-stone-400 font-medium">Professionnels</span>
                <h2 className="text-4xl md:text-5xl font-light text-stone-800 mt-4" style={{ fontFamily: "'Georgia', serif" }}>
                  Solutions Entreprises
                </h2>
                <div className="w-16 h-px bg-amber-700/40 mx-auto mt-6 mb-6" />
                <p className="text-stone-500 font-light max-w-2xl mx-auto">
                  Chez Brunchy's, nous comprenons l'importance de vos événements d'entreprise. C'est pourquoi nous offrons un service de livraison sur mesure pour rendre chaque occasion spéciale, directement dans vos locaux.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {b2bFormulas.map((f, i) => <FormulaCard key={i} item={f} type="b2b" />)}
              </div>
            </motion.div>
          )}

          {/* Events */}
          {activeTab === 'events' && (
            <motion.div key="events" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
              <div className="text-center mb-14">
                <span className="text-xs tracking-[0.4em] uppercase text-stone-400 font-medium">Célébrations</span>
                <h2 className="text-4xl md:text-5xl font-light text-stone-800 mt-4" style={{ fontFamily: "'Georgia', serif" }}>
                  Événements Privés
                </h2>
                <div className="w-16 h-px bg-amber-700/40 mx-auto mt-6 mb-6" />
                <p className="text-stone-500 font-light max-w-2xl mx-auto">
                  Anniversaires, EVJF, gender reveal, baby shower... Nous livrons une expérience culinaire riche et variée directement chez vous, pour rendre chaque événement inoubliable.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {eventFormulas.map((f, i) => <FormulaCard key={i} item={f} type="events" />)}
              </div>
            </motion.div>
          )}

          {/* Boxes */}
          {activeTab === 'boxes' && (
            <motion.div key="boxes" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
              <div className="text-center mb-14">
                <span className="text-xs tracking-[0.4em] uppercase text-stone-400 font-medium">À Emporter</span>
                <h2 className="text-4xl md:text-5xl font-light text-stone-800 mt-4" style={{ fontFamily: "'Georgia', serif" }}>
                  Nos Box
                </h2>
                <div className="w-16 h-px bg-amber-700/40 mx-auto mt-6 mb-6" />
                <p className="text-stone-500 font-light max-w-2xl mx-auto">
                  Box petit-déjeuner, brunch ou antipasti — à emporter, à offrir ou à faire livrer. Disponibles en plusieurs formats selon votre groupe.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {boxes.map((b, i) => <BoxCard key={i} box={b} />)}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-stone-800 text-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h3 className="text-3xl md:text-4xl font-light text-white mb-4" style={{ fontFamily: "'Georgia', serif" }}>
            Une demande spécifique ?
          </h3>
          <p className="text-white/60 font-light mb-8 max-w-xl mx-auto">
            Contactez-nous pour un devis personnalisé. Nous sommes dédiés à faire de votre prochaine occasion un moment exceptionnel.
          </p>
          <Link to="/Contact"
            className="inline-block px-10 py-4 rounded-full bg-[#7a4f3a] text-white text-xs tracking-[0.25em] uppercase hover:bg-[#5e3a28] transition-all duration-500">
            Nous contacter
          </Link>
        </motion.div>
      </section>
    </Layout>
  );
}