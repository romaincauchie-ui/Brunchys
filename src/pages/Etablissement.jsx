import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, Leaf, Sparkles, Sprout, MapPin, Heart, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '../components/brunchys/Layout';
import PageHero from '../components/brunchys/PageHero';

const galleryImages = [
  'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07502.jpg',
  'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07465.jpg',
  'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07446.jpg',
  'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07482.jpg',
  'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07492.jpg',
  'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07507.jpg',
  'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07429.jpg',
  'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07431.jpg',
];

const strengths = [
  {
    icon: Utensils,
    title: 'Cadre convivial et tendance',
    description: "Brunchy's n'est pas seulement un lieu où l'on mange, c'est un espace de vie. Avec son décor moderne et cosy, il offre l'atmosphère parfaite pour des retrouvailles entre amis, des rendez-vous matinaux, ou simplement pour profiter d'un moment de détente seul.",
  },
  {
    icon: Leaf,
    title: 'Fraîcheur et qualité',
    description: "La qualité est au cœur de notre philosophie. Chez Brunchy's, nous nous engageons à utiliser des ingrédients frais et de qualité pour chacun de nos plats.",
  },
  {
    icon: Sparkles,
    title: 'Diversité',
    description: "Brunchy's offre un menu varié, alliant des classiques du petit-déjeuner aux créations originales, pour satisfaire toutes les envies. Que vous soyez fan de sucré, de salé, ou en quête de nouvelles saveurs, il y a toujours quelque chose pour vous.",
  },
];

export default function Etablissement() {
  return (
    <Layout>
      <PageHero
        image="https://www.brunchys.be/wp-content/uploads/2024/08/DSC07502.jpg"
        tag="Brunchy's Charleroi"
        title="Notre Établissement"
        subtitle="Place du Manège 3, Charleroi — un espace chaleureux où chaque visite est une expérience."
      />

      {/* About Section */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <span className="text-xs tracking-[0.4em] uppercase text-stone-400 font-medium">Notre histoire</span>
              <h2 className="text-4xl md:text-5xl font-light text-stone-800 mt-4 mb-8" style={{ fontFamily: "'Georgia', serif" }}>
                Pourquoi venir chez nous ?
              </h2>
              <div className="w-16 h-px bg-amber-700/40 mb-8" />
              <p className="text-stone-500 text-lg leading-relaxed font-light mb-6">
                Imaginez un lieu où les saveurs classiques se mêlent à des innovations gourmandes. Des œufs brouillés onctueux aux pancakes moelleux, en passant par des smoothie bowls colorés et des viennoiseries tout juste sorties du four, chaque option est une promesse de plaisir.
              </p>
              <p className="text-stone-500 text-lg leading-relaxed font-light mb-10">
                Et pour accompagner ces délices, quoi de mieux qu'une boisson chaude réconfortante ou un cocktail maison ? Brunchy's n'est pas seulement un simple spot, c'est un espace où chaque visite devient une expérience conviviale et savoureuse.
              </p>
              <Link to="/NotreCarte" className="inline-block px-8 py-4 rounded-full bg-[#7a4f3a] text-white text-xs tracking-[0.2em] uppercase hover:bg-[#5e3a28] transition-all duration-400">
                Découvrir notre carte
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-2 gap-3">
              {[
                'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07446.jpg',
                'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07482.jpg',
                'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07492.jpg',
                'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07507.jpg',
              ].map((src, i) => (
                <div key={i} className={`overflow-hidden rounded-2xl ${i % 2 !== 0 ? 'translate-y-4' : ''}`}>
                  <img src={src} alt="" className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-16">
            <span className="text-xs tracking-[0.4em] uppercase text-stone-400 font-medium">Ce qui nous distingue</span>
            <h2 className="text-4xl md:text-5xl font-light text-stone-800 mt-4" style={{ fontFamily: "'Georgia', serif" }}>
              Nos points forts
            </h2>
            <div className="w-16 h-px bg-amber-700/40 mx-auto mt-6" />
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {strengths.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.15 }}
                  className="group text-center p-8">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-800/10 mb-6 group-hover:bg-amber-800/20 transition-colors duration-500">
                    <Icon className="w-6 h-6 text-amber-800/70" />
                  </div>
                  <h3 className="text-xl font-medium text-stone-800 mb-4" style={{ fontFamily: "'Georgia', serif" }}>{item.title}</h3>
                  <p className="text-stone-500 leading-relaxed font-light">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Circuit Court */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <span className="text-xs tracking-[0.4em] uppercase text-stone-400 font-medium">Notre philosophie</span>
              <h2 className="text-4xl md:text-5xl font-light text-stone-800 mt-4 mb-8" style={{ fontFamily: "'Georgia', serif" }}>
                Le goût du local
              </h2>
              <div className="w-16 h-px bg-amber-700/40 mb-8" />
              <p className="text-stone-500 text-lg leading-relaxed font-light mb-6">
                Nous croyons que bien manger commence par bien choisir. C'est pourquoi Brunchy's s'approvisionne en priorité auprès de producteurs et artisans locaux belges — pour des produits frais, savoureux et responsables.
              </p>
              <p className="text-stone-500 text-lg leading-relaxed font-light mb-10">
                Circuit court, zéro superflu : chaque ingrédient a une histoire et un producteur derrière lui. C'est ça, l'esprit Brunchy's.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Sprout, label: 'Producteurs locaux', sub: 'Belgique & alentours' },
                  { icon: MapPin, label: 'Circuit ultra-court', sub: 'Moins de CO₂' },
                  { icon: Truck, label: 'Livraisons directes', sub: 'Des producteurs à nous' },
                  { icon: Heart, label: 'Artisans de qualité', sub: 'Sélection rigoureuse' },
                ].map(({ icon: Icon, label, sub }, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-stone-50">
                    <div className="w-9 h-9 rounded-full bg-amber-800/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-amber-800/70" />
                    </div>
                    <div>
                      <p className="text-stone-800 text-sm font-medium">{label}</p>
                      <p className="text-stone-400 text-xs mt-0.5">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
              className="overflow-hidden rounded-2xl">
              <img src="https://www.brunchys.be/wp-content/uploads/2024/08/DSC07429.jpg" alt="Produits frais"
                className="w-full h-full object-cover aspect-[4/5] hover:scale-105 transition-transform duration-700" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-14">
            <span className="text-xs tracking-[0.4em] uppercase text-stone-400 font-medium">Galerie</span>
            <h2 className="text-4xl font-light text-stone-800 mt-4" style={{ fontFamily: "'Georgia', serif" }}>
              En images
            </h2>
            <div className="w-16 h-px bg-amber-700/40 mx-auto mt-6" />
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {galleryImages.map((src, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className={`overflow-hidden rounded-2xl group ${i === 0 || i === 5 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                <img src={src} alt="" className="w-full h-full object-cover aspect-square transition-transform duration-700 group-hover:scale-105" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}