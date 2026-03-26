import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import Layout from '../components/brunchys/Layout';
import PageHero from '../components/brunchys/PageHero';

const categories = [
  {
    name: 'Mis à l\'Honneur',
    description: 'Nos coups de cœur du moment — une sélection de nos meilleures créations à ne pas manquer.',
    items: [
      { name: 'Salade Légumineuses & Falafels', desc: '', price: '15,95€' },
      { name: 'Toast Éclat de Méditerranée', desc: '', price: '15,95€' },
      { name: 'Chocolat Chaud Aztèque', desc: '', price: '5,90€' },
      { name: "Brio'Chic & Mimosa", desc: '', price: '14,95€' },
      { name: 'Brioche Mystère des Bois', desc: '', price: '14,95€' },
      { name: "Brunchy's Bun Deluxe", desc: '', price: '17,45€' },
      { name: 'Croffles Signature', desc: '', price: '13,95€' },
      { name: 'Chocolat Chaud', desc: '', price: '5,60€' },
      { name: 'Chocolat Chaud Enfant', desc: '', price: '3,90€' },
      { name: 'Matcha Latte', desc: '', price: '5,60€' },
      { name: 'Ice Matcha by Brunchy\'s', desc: '', price: '5,90€' },
      { name: '💜 Ube Cloud by Brunchy\'s', desc: 'Création signature', price: '5,90€' },
      { name: 'Ubcha® Origine', desc: '', price: '7,90€' },
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07735.jpg',
  },
  {
    name: 'Créations autour de l\'Œuf',
    description: 'Shakshuka, œufs brouillés, omelette... l\'œuf dans tous ses états, à composer selon vos envies.',
    items: [
      { name: 'Shakshuka', desc: '', price: '12,95€' },
      { name: 'Délice de Truffe', desc: '', price: '14,45€' },
      { name: 'Œufs au Plat', desc: '', price: '7,50€' },
      { name: 'Œufs Brouillés', desc: '', price: '7,50€' },
      { name: 'Omelette', desc: '', price: '7,50€' },
      { name: '+ Halloumi', desc: 'Supplément', price: '+2,50€' },
      { name: '+ Fromage', desc: 'Supplément', price: '+1,50€' },
      { name: '+ Feta', desc: 'Supplément', price: '+1,50€' },
      { name: '+ Saumon', desc: 'Supplément', price: '+4,00€' },
      { name: '+ Poulet grillé', desc: 'Supplément', price: '+3,50€' },
      { name: '+ Œuf supplémentaire', desc: 'Supplément', price: '+1,90€' },
      { name: '+ Bacon', desc: 'Supplément', price: '+3,00€' },
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07502.jpg',
  },
  {
    name: 'Toasts & Brioches Salés',
    description: 'Des toasts et brioches généreux aux associations originales, pour un repas complet et savoureux.',
    items: [
      { name: 'Toast Provence Éclat', desc: '', price: '15,95€' },
      { name: 'Toast Éclat de Méditerranée', desc: '', price: '15,95€' },
      { name: 'Toast Coucher de Saumon', desc: '', price: '16,95€' },
      { name: 'Toast Élégance', desc: '', price: '16,45€' },
      { name: "Brio'Chic & Mimosa", desc: '', price: '14,95€' },
      { name: 'Brioche Mystère des Bois', desc: '', price: '14,95€' },
      { name: 'La Fantoastique', desc: 'Pour 2 personnes', price: '28,95€' },
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07511.jpg',
  },
  {
    name: 'Nos Sucrés Minutes',
    description: 'Pancakes, crêpes, pain perdu et croffles — nos incontournables sucrés préparés à la minute.',
    items: [
      { name: 'Pancakes Signature', desc: '', price: '13,95€' },
      { name: 'Pains Perdus Signature', desc: '', price: '13,95€' },
      { name: 'Croffles Signature', desc: '', price: '13,95€' },
      { name: 'Crêpe Signature', desc: '', price: '11,95€' },
      { name: 'Pancake à composer', desc: '', price: '9,50€' },
      { name: 'Pains Perdus à composer', desc: '', price: '9,50€' },
      { name: 'Crêpe à composer', desc: '', price: '7,50€' },
      { name: 'Cup Cake au choix', desc: '', price: '5,50€' },
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07453.jpg',
  },
  {
    name: 'Inspiration Lunch',
    description: 'Bagels, salades, soupes et buns pour un lunch alternatif, frais et généreux.',
    items: [
      { name: 'Bagel Poulet Gourmand & Salade', desc: '', price: '14,50€' },
      { name: 'Bagel Saumon Fraîcheur & Salade', desc: '', price: '14,95€' },
      { name: 'Bagel Caprese au Pesto & Salade', desc: '', price: '13,50€' },
      { name: 'Salade Légumineuses & Falafels', desc: '', price: '15,95€' },
      { name: 'Bun Délice Matinal', desc: '', price: '15,45€' },
      { name: "Brunchy's Bun Deluxe", desc: '', price: '17,45€' },
      { name: 'Soupe du Jour', desc: '', price: '8,95€' },
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07431.jpg',
  },
  {
    name: 'Cake Maison',
    description: 'Nos cakes et viennoiseries préparés maison chaque jour.',
    items: [
      { name: 'Portion de Carrot Cake', desc: '', price: '4,90€' },
      { name: 'Banana Bread', desc: '', price: '4,50€' },
      { name: 'Cake Maison Citron', desc: '', price: '4,90€' },
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07507.jpg',
  },
  {
    name: 'Healthy',
    description: 'Des options légères et nutritives pour bien commencer la journée.',
    items: [
      { name: 'Porridge Douceur Cacahuète', desc: '', price: '9,95€' },
      { name: "Brunchy's Sunrise Yogurt Bowl", desc: '', price: '8,95€' },
      { name: 'Bouquet de Fruits', desc: '', price: '7,50€' },
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07492.jpg',
  },
  {
    name: 'À Emporter',
    description: 'Commandez vos préférés à emporter — cookies, bagels et pâtisseries.',
    items: [
      { name: "Cookies 120g Brunchy's — choix vitrine", desc: '', price: '4,95€' },
      { name: 'Cup Cake au choix', desc: '', price: '5,50€' },
      { name: 'Bagel Poulet Gourmand', desc: '', price: '9,40€' },
      { name: 'Bagel Saumon & Fraîcheur', desc: '', price: '9,90€' },
      { name: 'Bagel Caprese au Pesto', desc: '', price: '8,90€' },
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07446.jpg',
  },
  {
    name: 'Thés & Infusions',
    description: 'Une sélection de thés et infusions bio pour une pause douce et réconfortante.',
    items: [
      { name: 'Thé à la Menthe Premium Bio', desc: '', price: '3,95€' },
      { name: 'Infusion Détox SereniThé Bio', desc: '', price: '3,95€' },
      { name: 'Thé Douceur Tropicale Bio', desc: '', price: '3,95€' },
      { name: 'Infusion Citron Gingembre Bio', desc: '', price: '3,95€' },
      { name: 'Thé Noir Earl Grey Bio', desc: '', price: '3,95€' },
      { name: 'Thé Vert au Jasmin Bio', desc: '', price: '3,95€' },
      { name: 'Thé Vert Sencha Bio', desc: '', price: '3,95€' },
      { name: 'Infusion Rooibos Fruits Rouges Bio', desc: '', price: '3,95€' },
      { name: 'Le Brunchy\'s Thé', desc: 'Notre création signature', price: '5,95€' },
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07425.jpg',
  },
  {
    name: 'Café',
    description: 'Nos cafés de spécialité, préparés avec soin. Personnalisez votre boisson avec nos laits végétaux et arômes.',
    items: [
      { name: 'Espresso', desc: '', price: '3,00€' },
      { name: 'Américain', desc: '', price: '3,50€' },
      { name: 'Long Black', desc: '', price: '3,50€' },
      { name: 'Flat White', desc: '', price: '3,70€' },
      { name: 'Cappuccino', desc: '', price: '3,90€' },
      { name: 'Latte Macchiatto', desc: '', price: '4,50€' },
      { name: 'Ice Coffee', desc: '', price: '5,50€' },
      { name: '+ Lait végétal (avoine, amande, vanille, coco)', desc: 'Supplément', price: '+1,00€' },
      { name: '+ Arôme (vanille, spéculoos, noisette, amaretto, caramel)', desc: 'Supplément — max 2', price: '+0,70€' },
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07425.jpg',
  },
  {
    name: 'Jus & Smoothies',
    description: 'Jus frais pressés et smoothies maison pour une pause vitaminée et gourmande.',
    items: [
      { name: 'Jus de Pomme Appelaere', desc: '', price: '4,10€' },
      { name: "Jus d'Orange pressé", desc: '', price: '4,10€' },
      { name: 'Jus de Poire De Perelaere', desc: '', price: '4,10€' },
      { name: 'Triple Shot Détox', desc: '', price: '5,90€' },
      { name: "Smoothie Zest'Ananas Twist", desc: '', price: '5,90€' },
      { name: 'Smoothie Tropic Mix', desc: '', price: '5,90€' },
      { name: 'Smoothie Fusion Fraise-Banane', desc: '', price: '5,90€' },
      { name: 'Smoothie Mangue Lactée', desc: '', price: '7,50€' },
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07465.jpg',
  },
  {
    name: 'Boissons Gourmandes',
    description: 'Nos créations chaudes et glacées pour les moments doux — chocolats, matchas et spécialités maison.',
    items: [
      { name: 'Chocolat Chaud', desc: '', price: '5,60€' },
      { name: 'Chocolat Chaud Aztèque', desc: '', price: '5,90€' },
      { name: 'Chocolat Chaud Enfant', desc: '', price: '3,90€' },
      { name: 'Matcha Latte', desc: '', price: '5,60€' },
      { name: 'Ice Matcha by Brunchy\'s', desc: '', price: '5,90€' },
      { name: 'Ice Coffee', desc: '', price: '5,50€' },
      { name: '💜 Ube Cloud by Brunchy\'s', desc: 'Création signature', price: '5,90€' },
      { name: 'Ubcha® Origine', desc: '', price: '7,90€' },
      { name: '+ Lait végétal (avoine, amande, vanille, coco)', desc: 'Supplément', price: '+1,00€' },
      { name: '+ Arôme (vanille, spéculoos, noisette, amaretto, caramel)', desc: 'Supplément — max 2', price: '+0,70€' },
      { name: '+ Coulis de Framboise maison', desc: 'Supplément Ice Matcha', price: '+2,90€' },
      { name: '+ Coulis de Fraise maison', desc: 'Supplément Ice Matcha', price: '+2,50€' },
      { name: '+ Coulis Mangue/Passion maison', desc: 'Supplément Ice Matcha', price: '+2,70€' },
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07446.jpg',
  },
  {
    name: 'Viennoiseries & Pâtisseries',
    description: 'Nos douceurs maison préparées chaque jour — viennoiseries moelleuses et pâtisseries gourmandes.',
    items: [
      { name: 'Banana Bread', desc: 'Viennoiserie', price: '4,50€' },
      { name: 'Cake Maison Citron', desc: 'Viennoiserie', price: '4,90€' },
      { name: 'Cookie Pistache', desc: 'Pâtisserie maison', price: '6,95€' },
      { name: 'Cookie Cacahuète Caramel Beurre Salé', desc: 'Pâtisserie maison', price: '6,95€' },
      { name: 'Cookie Chocolat & Noix', desc: 'Pâtisserie maison', price: '6,95€' },
      { name: 'Cup Cake au choix', desc: 'Pâtisserie maison', price: '5,50€' },
      { name: 'Portion de Tarte Brookies', desc: 'Pâtisserie maison', price: '6,95€' },
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07482.jpg',
  },
  {
    name: 'Soft',
    description: 'Des boissons fraîches et originales — kéfirs artisanaux, sodas naturels et kombucha.',
    items: [
      { name: 'Kéfir Gingembre & Curcuma 33cl', desc: '', price: '4,95€' },
      { name: 'Kéfir Fleur de Sureau 33cl', desc: '', price: '4,95€' },
      { name: 'Kéfir Hibiscus & Feuille de Cassis 33cl', desc: '', price: '4,95€' },
      { name: 'Kombucha Sapin Douglas', desc: '', price: '4,90€' },
      { name: 'Almdudler 35cl', desc: '', price: '3,95€' },
      { name: 'Ritchie Cola', desc: '', price: '3,20€' },
      { name: 'Ritchie Cola Zero', desc: '', price: '3,20€' },
      { name: 'Ritchie Citron-Gingembre', desc: '', price: '3,20€' },
      { name: 'Ritchie Orange', desc: '', price: '3,20€' },
      { name: 'Ritchie Citron-Framboise', desc: '', price: '3,20€' },
      { name: 'Ritchie Pamplemousse-Ananas', desc: '', price: '3,20€' },
      { name: 'Eau plate 50cl', desc: '', price: '4,45€' },
      { name: 'Petite Eau plate 25cl', desc: '', price: '2,45€' },
      { name: 'Eau pétillante 50cl', desc: '', price: '4,45€' },
      { name: 'Petite Eau pétillante 25cl', desc: '', price: '2,45€' },
    ],
    img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07492.jpg',
  },
];

export default function NotreCarte() {
  const [active, setActive] = useState(0);

  return (
    <Layout>
      <PageHero
        image="https://www.brunchys.be/wp-content/uploads/2024/08/DSC07429.jpg"
        tag="Brunchy's"
        title="Notre Carte"
        subtitle="Petit-déjeuner, brunch, lunch — du sucré, du salé, du fait maison."
      />

      {/* CTA Click & Collect */}
      <div className="bg-stone-800 py-5">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/80 text-sm font-light">Commandez directement depuis votre téléphone avec notre carte Click & Collect</p>
          <a href="https://www.smartendr.be/kiosk/?qr=954a0fc0-d7fc-4412-b24d-f3cc6da15497#start"
            target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 border border-white/30 text-white text-xs tracking-[0.2em] uppercase hover:bg-white hover:text-stone-800 transition-all duration-400 whitespace-nowrap">
            <ExternalLink className="w-4 h-4" /> Carte Click & Collect
          </a>
        </div>
      </div>

      {/* Category Tabs */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-14">
            <span className="text-xs tracking-[0.4em] uppercase text-stone-400 font-medium">Explorez</span>
            <h2 className="text-4xl md:text-5xl font-light text-stone-800 mt-4" style={{ fontFamily: "'Georgia', serif" }}>
              Nos catégories
            </h2>
            <div className="w-16 h-px bg-amber-700/40 mx-auto mt-6" />
          </motion.div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-14">
            {categories.map((cat, i) => (
              <button key={i} onClick={() => setActive(i)}
                className={`px-5 py-2.5 rounded-full text-xs tracking-[0.2em] uppercase transition-all duration-300 ${
                  active === i ? 'bg-stone-800 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}>
                {cat.name}
              </button>
            ))}
          </div>

          {/* Active Category */}
          <motion.div key={active} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div>
              <h3 className="text-3xl font-light text-stone-800 mb-4" style={{ fontFamily: "'Georgia', serif" }}>
                {categories[active].name}
              </h3>
              <p className="text-stone-500 font-light leading-relaxed mb-10">{categories[active].description}</p>
              <div className="space-y-1">
                {categories[active].items.map((item, j) => (
                  <div key={j} className="flex items-center justify-between py-4 border-b border-stone-100 last:border-0">
                    <div className="flex-1 pr-6">
                      <h4 className="font-medium text-stone-800">{item.name}</h4>
                      {item.desc && <p className="text-stone-400 text-sm font-light mt-0.5">{item.desc}</p>}
                    </div>
                    <span className="text-stone-700 font-medium text-sm whitespace-nowrap">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl sticky top-28">
              <img src={categories[active].img} alt={categories[active].name}
                className="w-full aspect-[4/5] object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mention */}
      <section className="py-14 bg-stone-50 text-center">
        <p className="text-stone-400 text-sm font-light">
          La carte peut évoluer selon les saisons et la disponibilité des produits. Prix TTC, TVA incluse.
        </p>
      </section>
    </Layout>
  );
}