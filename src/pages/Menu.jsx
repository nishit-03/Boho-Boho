import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Coffee, IceCreamCone, Wine, UtensilsCrossed, Flame } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import PageTransition from '../components/PageTransition';

/* ─── Menu Data (Real Boho Boho Pune dishes) ─────── */
const menuCategories = [
  {
    id: 'coffee',
    label: 'Coffee',
    icon: Coffee,
    items: [
      { name: 'Espresso', price: '₹180', desc: 'A bold, concentrated shot of our single-origin roast', veg: true },
      { name: 'Americano', price: '₹200', desc: 'Espresso with hot water for a smooth, full-bodied cup', veg: true },
      { name: 'Cappuccino', price: '₹250', desc: 'Espresso with steamed milk and velvety microfoam', veg: true },
      { name: 'Café Latte', price: '₹260', desc: 'Smooth espresso blended with creamy steamed milk', veg: true },
      { name: 'Flat White', price: '₹270', desc: 'Double ristretto with textured milk, silky smooth', veg: true },
      { name: 'Mocha', price: '₹290', desc: 'Espresso, rich chocolate, and steamed milk', veg: true },
      { name: 'Cold Brew', price: '₹280', desc: '18-hour steeped cold brew, naturally sweet and smooth', veg: true },
      { name: 'Iced Latte', price: '₹280', desc: 'Chilled espresso over ice with cold milk', veg: true },
      { name: 'Vietnamese Coffee', price: '₹300', desc: 'Strong drip coffee with sweetened condensed milk', veg: true },
      { name: 'Hazelnut Latte', price: '₹310', desc: 'Our signature latte infused with roasted hazelnut', veg: true },
    ],
  },
  {
    id: 'beverages',
    label: 'Beverages',
    icon: Wine,
    items: [
      { name: 'Matcha Latte', price: '₹300', desc: 'Ceremonial-grade matcha whisked with oat milk', veg: true },
      { name: 'Hot Chocolate', price: '₹280', desc: 'Belgian chocolate melted into steamed milk', veg: true },
      { name: 'Chai Latte', price: '₹220', desc: 'Spiced Indian chai with frothed milk', veg: true },
      { name: 'Fresh Orange Juice', price: '₹250', desc: 'Freshly squeezed, no added sugar', veg: true },
      { name: 'Berry Smoothie', price: '₹320', desc: 'Mixed berries, banana, yogurt, and honey', veg: true },
      { name: 'Mango Lassi', price: '₹250', desc: 'Alphonso mango blended with creamy yogurt', veg: true },
      { name: 'Iced Matcha', price: '₹310', desc: 'Cold whisked matcha over ice with milk of choice', veg: true },
      { name: 'Lavender Lemonade', price: '₹260', desc: 'House-made lavender syrup with fresh lemon', veg: true },
    ],
  },
  {
    id: 'food',
    label: 'Food',
    icon: UtensilsCrossed,
    items: [
      { name: 'Avocado Toast', price: '₹350', desc: 'Smashed avocado on sourdough with cherry tomatoes and microgreens', veg: true },
      { name: 'Eggs Benedict', price: '₹380', desc: 'Poached eggs on English muffin with hollandaise', veg: true },
      { name: 'Shakshuka', price: '₹340', desc: 'Baked eggs in spiced tomato sauce with crusty bread', veg: true },
      { name: 'Mushroom on Toast', price: '₹320', desc: 'Sautéed wild mushrooms with garlic butter on sourdough', veg: true },
      { name: 'Chicken Club Sandwich', price: '₹380', desc: 'Grilled chicken, bacon, lettuce, tomato on toasted bread', veg: false },
      { name: 'Pesto Pasta', price: '₹360', desc: 'Penne with house-made basil pesto and parmesan', veg: true },
      { name: 'Grilled Chicken Bowl', price: '₹420', desc: 'Rice bowl with grilled chicken, greens, and tahini dressing', veg: false },
      { name: 'Falafel Wrap', price: '₹320', desc: 'Crispy falafel with hummus, pickled veggies in pita', veg: true },
      { name: 'Caesar Salad', price: '₹310', desc: 'Romaine, croutons, parmesan with classic Caesar dressing', veg: true },
      { name: 'Paneer Tikka Sandwich', price: '₹340', desc: 'Spiced paneer tikka with mint chutney on multigrain', veg: true },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    icon: IceCreamCone,
    items: [
      { name: 'Tres Leches Cake', price: '₹320', desc: 'Three-milk soaked sponge topped with whipped cream', veg: true },
      { name: 'Tiramisu', price: '₹350', desc: 'Classic Italian layered coffee-mascarpone dessert', veg: true },
      { name: 'Chocolate Brownie', price: '₹280', desc: 'Warm fudgy brownie with vanilla ice cream', veg: true },
      { name: 'Cheesecake', price: '₹340', desc: 'New York style baked cheesecake with berry compote', veg: true },
      { name: 'Banana Bread', price: '₹220', desc: 'House-baked with walnuts, served warm with butter', veg: true },
      { name: 'Crème Brûlée', price: '₹300', desc: 'Vanilla bean custard with caramelized sugar crust', veg: true },
      { name: 'Affogato', price: '₹260', desc: 'Vanilla gelato drowned in a shot of hot espresso', veg: true },
    ],
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('coffee');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const currentCategory = menuCategories.find((c) => c.id === activeCategory);

  return (
    <PageTransition>
      {/* Hero Banner */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-20 bg-cream">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
          <ScrollReveal animation="fadeUp">
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-warm-yellow mb-4">
              Curated with Love
            </p>
          </ScrollReveal>
          <ScrollReveal animation="fadeUp" delay={0.1}>
            <h1 className="font-serif text-maroon leading-[0.95] mb-6">
              Our <span className="italic font-light">Menu</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal animation="fadeUp" delay={0.2}>
            <p className="font-sans text-maroon-light text-lg max-w-xl leading-relaxed">
              Each dish is crafted with intention — seasonal ingredients,
              global inspiration, and a touch of bohemian soul.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="sticky top-20 md:top-24 z-30 bg-cream/95 backdrop-blur-md border-y border-maroon/8">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex gap-1 overflow-x-auto py-1 no-scrollbar">
            {menuCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative flex items-center gap-2 px-5 py-3 font-sans text-sm tracking-wide whitespace-nowrap transition-all duration-300 bg-transparent border-none cursor-pointer ${
                    activeCategory === cat.id
                      ? 'text-maroon'
                      : 'text-maroon-light/60 hover:text-maroon'
                  }`}
                >
                  <Icon size={16} />
                  {cat.label}
                  {activeCategory === cat.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-2 right-2 h-[2px] bg-warm-yellow"
                      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-16 md:py-24 bg-cream min-h-[60vh]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Category Header */}
              <div className="mb-12">
                <h2 className="font-serif text-maroon text-3xl md:text-4xl mb-2">
                  {currentCategory.label}
                </h2>
                <span className="editorial-line" />
              </div>

              {/* Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
                {currentCategory.items.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                    className="group py-6 border-b border-maroon/8 last:border-b-0"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1.5">
                          {item.veg ? (
                            <span className="w-4 h-4 border border-green-700 flex items-center justify-center rounded-sm">
                              <span className="w-2 h-2 bg-green-700 rounded-full" />
                            </span>
                          ) : (
                            <span className="w-4 h-4 border border-red-700 flex items-center justify-center rounded-sm">
                              <Flame size={10} className="text-red-700" />
                            </span>
                          )}
                          <h3 className="font-serif text-maroon text-lg md:text-xl m-0 group-hover:text-warm-yellow transition-colors duration-300">
                            {item.name}
                          </h3>
                        </div>
                        <p className="font-sans text-maroon-light/70 text-sm leading-relaxed m-0">
                          {item.desc}
                        </p>
                      </div>
                      <span className="font-serif text-maroon text-lg md:text-xl font-medium whitespace-nowrap pt-0.5">
                        {item.price}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 md:py-28 bg-cream-dark">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 text-center">
          <ScrollReveal animation="fadeUp">
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-warm-yellow mb-4">
              Dietary Preferences
            </p>
            <h3 className="font-serif text-maroon text-2xl md:text-3xl mb-6">
              We accommodate all dietary needs
            </h3>
            <p className="font-sans text-maroon-light text-sm max-w-md mx-auto leading-relaxed mb-2">
              <Leaf size={14} className="inline text-green-700 mr-1" />
              Most of our menu is vegetarian-friendly. Please inform our staff about any allergies or dietary restrictions.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
