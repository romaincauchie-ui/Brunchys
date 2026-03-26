import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, Instagram, Facebook, Users, Sprout, MapPin, Heart } from 'lucide-react';
import Layout from '../components/brunchys/Layout';

const galleryImages = [
'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07502.jpg',
'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07465.jpg',
'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07446.jpg',
'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07482.jpg',
'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07492.jpg',
'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07507.jpg'];


const highlights = [
{
  title: 'Cadre convivial',
  desc: 'Un espace de vie moderne et cosy, parfait pour vos retrouvailles.',
  img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07431.jpg',
  link: '/Etablissement'
},
{
  title: 'Notre carte',
  desc: 'Des classiques revisités, du sucré, du salé, pour toutes les envies.',
  img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07429.jpg',
  link: '/NotreCarte'
},
{
  title: 'Offres & Évènements',
  desc: 'Buffets entreprise, événements privés, box à emporter.',
  img: 'https://www.brunchys.be/wp-content/uploads/2024/08/DSC07453.jpg',
  link: '/Offres'
}];


export default function Home() {
  const scrollDown = () => {
    document.getElementById('intro')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://www.brunchys.be/wp-content/uploads/2024/08/DSC07735.jpg"
          alt="Brunchy's" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }}>
            <p className="text-white/60 text-xs tracking-[0.5em] uppercase mb-6 font-light">Sweety & Salty • Charleroi</p>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-light text-white tracking-tight mb-6" style={{ fontFamily: "'Georgia', serif" }}>
              Brunchy's
            </h1>
            <p className="text-white/70 text-lg md:text-xl font-light max-w-lg mx-auto mb-12 leading-relaxed">
              Le coin chaleureux et tendance de Charleroi où vos pauses repas prennent une tout autre dimension.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/Etablissement"
            className="px-10 py-4 rounded-full border border-white/40 text-white text-xs tracking-[0.25em] uppercase hover:bg-white hover:text-[#7a4f3a] transition-all duration-500">
              Découvrir l'établissement
            </Link>
            <Link to="/NotreCarte"
            className="px-10 py-4 rounded-full bg-[#7a4f3a] text-white text-xs tracking-[0.25em] uppercase hover:bg-[#5e3a28] transition-all duration-500">
              Notre carte
            </Link>
          </motion.div>
        </div>

        <motion.button onClick={scrollDown} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </motion.button>
      </section>

      {/* Intro */}
      <section id="intro" className="py-24 lg:py-36 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="text-center mb-20 max-w-3xl mx-auto">
            <span className="text-xs tracking-[0.4em] uppercase text-stone-400 font-medium">Bienvenue</span>
            <h2 className="text-4xl md:text-5xl font-light text-stone-800 mt-4 mb-8" style={{ fontFamily: "'Georgia', serif" }}>
              Vivez l'expérience Brunchy's
            </h2>
            <div className="w-16 h-px bg-amber-700/40 mx-auto mb-8" />
            <p className="text-stone-500 text-lg leading-relaxed font-light">
              Bienvenue chez Brunchy's, le coin chaleureux et tendance de Charleroi où vos pauses repas prennent une tout autre dimension. Que vous soyez un lève-tôt en quête d'un petit-déjeuner revigorant ou un amateur de brunch décontracté, vous trouverez votre bonheur ici.
            </p>
          </motion.div>

          {/* Image grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mb-16">
            {galleryImages.map((src, i) =>
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.08 }}
            className="overflow-hidden aspect-square group rounded-2xl">
                <img src={src} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </motion.div>
            )}
          </div>

          <div className="text-center">
            <Link to="/Etablissement" className="inline-flex items-center gap-2 text-stone-600 text-sm tracking-[0.2em] uppercase hover:text-stone-900 transition-colors border-b border-stone-300 hover:border-stone-600 pb-1">
              Voir l'établissement <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Circuit Court */}
      <section className="py-16 bg-white border-y border-stone-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-20">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="flex-1">
              <span className="text-xs tracking-[0.4em] uppercase text-amber-700/70 font-medium">Notre engagement</span>
              <h2 className="text-3xl md:text-4xl font-light text-stone-800 mt-3 mb-5" style={{ fontFamily: "'Georgia', serif" }}>
                Produits locaux &amp; circuit court
              </h2>
              <div className="w-12 h-px bg-amber-700/40 mb-5" />
              <p className="text-stone-500 font-light leading-relaxed">
                Chez Brunchy's, nous nous approvisionnons en priorité auprès de producteurs locaux belges. Moins de kilomètres, plus de fraîcheur — et une façon concrète de soutenir notre territoire.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
              className="flex-1 grid grid-cols-3 gap-4 w-full">
              {[
                { icon: Sprout, label: 'Producteurs locaux', sub: 'Belgique & région' },
                { icon: MapPin, label: 'Km limités', sub: 'Circuit ultra-court' },
                { icon: Heart, label: 'Fait avec soin', sub: 'Artisans de qualité' },
              ].map(({ icon: Icon, label, sub }, i) => (
                <div key={i} className="flex flex-col items-center text-center p-4 rounded-xl bg-stone-50">
                  <div className="w-10 h-10 rounded-full bg-amber-800/10 flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4 text-amber-800/70" />
                  </div>
                  <p className="text-stone-800 text-sm font-medium">{label}</p>
                  <p className="text-stone-400 text-xs mt-0.5">{sub}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3 Highlights */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-16">
            <span className="text-xs tracking-[0.4em] uppercase text-stone-400 font-medium">Explorez</span>
            <h2 className="text-4xl md:text-5xl font-light text-stone-800 mt-4" style={{ fontFamily: "'Georgia', serif" }}>
              Tout ce que nous offrons
            </h2>
            <div className="w-16 h-px bg-amber-700/40 mx-auto mt-6" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {highlights.map((item, i) =>
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.15 }}>
                <Link to={item.link} className="group block overflow-hidden">
                  <div className="overflow-hidden aspect-[4/3] mb-6 rounded-2xl">
                    <img src={item.img} alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <h3 className="text-xl font-medium text-stone-800 mb-2 group-hover:text-stone-600 transition-colors" style={{ fontFamily: "'Georgia', serif" }}>
                    {item.title}
                  </h3>
                  <p className="text-stone-500 text-sm font-light leading-relaxed mb-4">{item.desc}</p>
                  <span className="inline-flex items-center gap-1 text-xs tracking-[0.2em] uppercase text-stone-500 group-hover:text-stone-900 transition-colors border-b border-stone-200 group-hover:border-stone-600 pb-0.5">
                    En savoir plus <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Avis Clients */}
      <section className="py-24 bg-[#f5ede6]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-16">
            <span className="text-xs tracking-[0.4em] uppercase text-stone-400 font-medium">Témoignages</span>
            <h2 className="text-4xl md:text-5xl font-light text-stone-800 mt-4" style={{ fontFamily: "'Georgia', serif" }}>
              Ce que disent nos clients
            </h2>
            <div className="w-16 h-px bg-amber-700/40 mx-auto mt-6" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
            {
              name: 'Sophie M.',
              note: '★★★★★',
              text: 'Un endroit absolument charmant ! Le brunch était délicieux, les produits frais et le service aux petits soins. On y retourne très vite !',
              date: 'Mars 2025'
            },
            {
              name: 'Thomas D.',
              note: '★★★★★',
              text: `Meilleur brunch de Charleroi sans hésitation. L'ambiance est cosy, la carte variée et les eggs benedict sont à tomber par terre.`,
              date: 'Février 2025'
            },
            {
              name: 'Camille L.',
              note: '★★★★★',
              text: `Nous avons organisé un buffet d'entreprise avec Brunchy's — tout était parfait, la livraison ponctuelle et les plats excellents. Merci !`,
              date: 'Janvier 2025'
            }].
            map((avis, i) =>
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }}
            className="bg-white p-8 rounded-2xl shadow-sm flex flex-col gap-4">
                <p className="text-amber-600 text-sm tracking-wider">{avis.note}</p>
                <p className="text-stone-600 font-light leading-relaxed text-sm flex-1">"{avis.text}"</p>
                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <span className="font-medium text-stone-800 text-sm">{avis.name}</span>
                  <span className="text-stone-400 text-xs">{avis.date}</span>
                </div>
              </motion.div>
            )}
          </div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-center mt-12">
            <a href="https://www.google.com/maps/search/Brunchy's+Charleroi" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-stone-500 text-xs tracking-[0.2em] uppercase hover:text-[#7a4f3a] transition-colors border-b border-stone-300 hover:border-[#7a4f3a] pb-1">
              Voir tous les avis Google <ArrowRight className="w-3 h-3" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Communauté */}
      <section className="py-24 bg-stone-900 overflow-hidden relative">
        {/* Background texture */}
        <div className="absolute inset-0 opacity-10">
          <img src="https://www.brunchys.be/wp-content/uploads/2024/08/DSC07507.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-16">
            <span className="text-xs tracking-[0.4em] uppercase text-amber-600/80 font-medium">Rejoignez-nous</span>
            <h2 className="text-4xl md:text-5xl font-light text-white mt-4 mb-6" style={{ fontFamily: "'Georgia', serif" }}>
              Brunchy's, c'est avant tout<br />une communauté
            </h2>
            <div className="w-16 h-px bg-amber-700/40 mx-auto mb-6" />
            <p className="text-white/50 font-light max-w-2xl mx-auto text-lg leading-relaxed">
              Des milliers de gourmands nous suivent au quotidien. Rejoignez la famille Brunchy's, partagez vos moments et restez connectés à l'actualité du restaurant.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Instagram */}
            <motion.a
              href="https://www.instagram.com/brunchys.be/"
              target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-600/20 via-pink-600/20 to-orange-500/20 border border-white/10 p-8 flex flex-col items-center text-center hover:border-pink-400/30 transition-all duration-500">

              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500">
                <Instagram className="w-7 h-7 text-white" />
              </div>
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-4 h-4 text-pink-400" />
                <span className="text-3xl font-light text-white">6000 +</span>
              </div>
              <p className="text-white/40 text-xs tracking-[0.2em] uppercase mb-4">abonnés Instagram</p>
              <p className="text-white/60 text-sm font-light leading-relaxed mb-6">
                Photos gourmandes, coulisses du restaurant, nouvelles créations — notre Instagram c'est un voyage visuel au quotidien.
              </p>
              <span className="inline-flex items-center gap-2 text-pink-400 text-xs tracking-[0.2em] uppercase group-hover:gap-3 transition-all">
                Nous suivre <ArrowRight className="w-3 h-3" />
              </span>
            </motion.a>

            {/* Facebook */}
            <motion.a
              href="https://www.facebook.com/Brunchys.be"
              target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}
              className="group relative overflow-hidden rounded-2xl bg-blue-600/10 border border-white/10 p-8 flex flex-col items-center text-center hover:border-blue-400/30 transition-all duration-500">

              <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500">
                <Facebook className="w-7 h-7 text-white" />
              </div>
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-4 h-4 text-blue-400" />
                <span className="text-3xl font-light text-white">4 800+</span>
              </div>
              <p className="text-white/40 text-xs tracking-[0.2em] uppercase mb-4">abonnés Facebook</p>
              <p className="text-white/60 text-sm font-light leading-relaxed mb-6">
                Actualités, offres spéciales, événements à venir — suivez notre page Facebook pour ne rien manquer.
              </p>
              <span className="inline-flex items-center gap-2 text-blue-400 text-xs tracking-[0.2em] uppercase group-hover:gap-3 transition-all">
                Nous suivre <ArrowRight className="w-3 h-3" />
              </span>
            </motion.a>
          </div>

          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-center text-white/30 text-xs tracking-[0.2em] uppercase mt-10">
            +8 000 membres dans la communauté Brunchy's
          </motion.p>
        </div>
      </section>

      {/* Presse */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-16">
            <span className="text-xs tracking-[0.4em] uppercase text-stone-400 font-medium">Ils parlent de nous</span>
            <h2 className="text-4xl md:text-5xl font-light text-stone-800 mt-4" style={{ fontFamily: "'Georgia', serif" }}>
              Dans la presse
            </h2>
            <div className="w-16 h-px bg-amber-700/40 mx-auto mt-6" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                source: 'So Soir — Le Soir',
                date: 'Août 2024',
                logo: null,
                tag: 'À table',
                title: 'Où manger un bon brunch à Charleroi ?',
                quote: "Brunchy's, c'est la nouvelle adresse cosy et esthétique pour petit-déjeuner avec style. Des toasts de saison hyper gourmands, des buns, des yogurt bowls, des salades de fruits frais ou encore des pancakes à composer soi-même. On arrose le tout d'un bon café ou d'un smoothie et on craque pour leurs cookies maison à la pistache et au chocolat belge.",
                url: 'https://sosoir.lesoir.be/617974/article/2024-08-25/ou-manger-un-bon-brunch-charleroi',
              },
              {
                source: 'Gaël Magazine',
                date: '2024',
                logo: null,
                tag: 'Bonnes adresses',
                title: '3 adresses gourmandes pour dévorer un brunch à Charleroi',
                quote: "C'est la grande nouveauté brunch, que les Carolos doivent absolument tester. Dans ce merveilleux univers, cohabitent œufs brouillés onctueux, pancakes moelleux et toasts gourmets. Il ne restera pas une seule miette dans vos assiettes. Le début du bonheur commence clairement en ces lieux, au décor moderne et cosy. À découvrir de toute urgence !",
                url: 'https://www.gael.be/bonnes-adresses/3-adresses-gourmandes-pour-devorer-un-brunch-a-charleroi/',
              },
              {
                source: 'Charleroi Métropole',
                date: '2024',
                logo: null,
                tag: 'Où bruncher',
                title: 'Où bruncher à Charleroi Métropole ?',
                quote: "Une déco chaleureuse et tendance, une carte alléchante et originale, des goûts authentiques, du fait-maison, de la créativité, des produits frais : le Brunchy's, c'est tout cela à la fois ! Toasts et brioches salées, bagels, buns, salades aux touches originales, crêpes, pain perdu, cookies à tomber… Une chose est certaine : vous y reviendrez !",
                url: 'https://charleroi-metropole.be/fr/decouvrir/ou-bruncher-a-charleroi-metropole/',
              },
            ].map((article, i) => (
              <motion.a
                key={i}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group flex flex-col bg-stone-50 rounded-2xl p-8 hover:shadow-md transition-all duration-300 border border-stone-100 hover:border-stone-200"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs tracking-[0.25em] uppercase text-amber-700/80 font-medium">{article.tag}</span>
                  <span className="text-stone-400 text-xs">{article.date}</span>
                </div>
                <div className="text-4xl text-amber-700/30 font-serif leading-none mb-4">"</div>
                <p className="text-stone-600 font-light leading-relaxed text-sm flex-1 italic mb-6">
                  {article.quote}
                </p>
                <div className="pt-5 border-t border-stone-200 flex items-center justify-between">
                  <span className="font-medium text-stone-800 text-sm">{article.source}</span>
                  <span className="text-xs tracking-[0.15em] uppercase text-stone-400 group-hover:text-[#7a4f3a] transition-colors flex items-center gap-1">
                    Lire l'article
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Gift Card Banner */}
      <section className="relative py-28 overflow-hidden">
        <img src="https://www.brunchys.be/wp-content/uploads/2024/08/DSC07511.jpg" alt="Bon cadeau"
        className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-xs tracking-[0.4em] uppercase text-white/50 font-medium">Offrez un moment</span>
            <h2 className="text-4xl md:text-5xl font-light text-white mt-3 mb-6" style={{ fontFamily: "'Georgia', serif" }}>
              Envie de faire plaisir ?
            </h2>
            <p className="text-white/70 font-light max-w-xl mx-auto mb-10 text-lg leading-relaxed">
              Offrez un bon cadeau Brunchy's — disponibles en différents montants, à recevoir par e-mail ou directement en restaurant.
            </p>
            <Link to="/Contact"
            className="inline-block px-10 py-4 rounded-full bg-[#7a4f3a] text-white text-xs tracking-[0.25em] uppercase hover:bg-[#5e3a28] transition-all duration-500">
              Commander un bon cadeau
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>);

}