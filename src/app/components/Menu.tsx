import { MenuSection } from './MenuSection';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import pic2 from "./pic2.jpg";
import pic3 from "./pic3.jpg";
import pic4 from "./pic4.jpg";
import pic5 from "./pic5.jpg";
import pic6 from "./pic6.jpg";
import pic7 from "./pic7.jpg";
import pic8 from "./pic8.jpg";
import pic9 from "./pic9.jpg";
import pic10 from "./pic10.jpg";
import pic11 from "./pic11.jpg";
import pic12 from "./pic12.jpg";
import pic13 from "./pic13.jpg";
import pic14 from "./pic14.jpg";
import pic15 from "./pic15.jpg";


const menuData = [
  {
    title: "Samoosas (Frozen)",
    description: "Available per dozen - serves 2-3 people",
    image: pic2,
    items: [
      { name: "Mince", price: "R45" },
      { name: "Chicken", price: "R40" },
      { name: "Potato", price: "R40" },
      { name: "Sweetcorn", price: "R40" },
      { name: "Tinfish", price: "R40" },
      { name: "Chicken & Jalapeño", price: "R45" },
    ]
  },
  {
    title: "Moons (Frozen)",
    description: "Available per dozen - serves 2-3 people",
    image: pic3,
    items: [
      { name: "Chicken", price: "R40" },
      { name: "Chicken & Cheese", price: "R40" },
      { name: "Cheese & Jalapeño", price: "R40" },
      { name: "Cheese & Mushroom", price: "R40" },
      { name: "Chicken & Jalapeño", price: "R45" },
    ]
  },
  {
    title: "Mini Pizzas (Frozen)",
    description: "Available per dozen - serves 3-4 people",
    image: pic4,
    items: [
      { name: "Steak", price: "Contact" },
      { name: "Chicken", price: "Contact" },
      { name: "Cheese & Mushroom", price: "Contact" },
    ]
  },
  {
    title: "Mini Subs",
    description: "Available per dozen - serves 3-4 people",
    image: pic5,
    items: [
      { name: "Mini Subs - Cheese & Mushroom", price: "Contact" },
      { name: "Mini Subs - Chicken", price: "Contact" },
      { name: "Mini Subs - Steak", price: "Contact" },
      
    ]
  },
  {
    title: "Pies (Frozen)",
    description: "Available per dozen - serves 3-4 people",
    image: pic6,
    items: [
      { name: "Chicken & Cheese", price: "R85" },
      { name: "Cheese & Mushroom", price: "R85" },
      { name: "Chicken & Mushroom", price: "R85" },
      { name: "Mince", price: "R85" },
      { name: "Steak", price: "R85" },
      { name: "Sausage Rolls", price: "R120" },
    ]
  },
  {
    title: "Patha Pies & Rolls",
    description: "Delicious pastry options",
    image: pic7,
    items: [
      { name: "Patha Pies", price: "R60" },
      { name: "Patha Rolls", price: "R45" },
    ]
  },
  {
    title: "Mini Croissants (Frozen)",
    description: "Available per dozen - serves 2-3 people",
    image: pic8,
    items: [
      { name: "Steak", price: "Contact" },
      { name: "Chicken", price: "Contact" },
    ]
  },
  {
    title: "Pickles / Achaar",
    description: "Available in 250g bottles",
    image: pic9,
    items: [
      { name: "Mango", price: "R40", description: "Seasonal" },
      { name: "Kumquat", price: "R40", description: "Seasonal" },
      { name: "Carrot", price: "R35" },
      { name: "Vegetable", price: "R40" },
      { name: "Chilli", price: "R35" },
    ]
  },
  {
    title: "Fish Cakes",
    description: "Baked or fried options available",
    image: pic10,
    items: [
      { name: "Fish Cakes", price: "Contact", description: "Serves 3-4 people" },
    ]
  },
  {
    title: "Custom Platters",
    description: "Baked or fried - tailored to your needs",
    image: pic11,
    items: [
      { 
        name: "Custom Platters & Boxes", 
        price: "From R100",
        description: "Customized according to your specifications. Prices vary by item and quantity."
      },
    ]
  },
  {
    title: "Cupcakes & Desserts",
    description: "Sweet treats for every occasion",
    image: pic12,
    items: [
      { name: "Christmas Cupcakes", price: "R120", description: "Per dozen" },
      { name: "Burfee Truffles", price: "R250", description: "2 dozen" },
      { name: "Custom Letter Cupcakes", price: "R300", description: "Shaped for special occasions" },
    ]
  },
  {
    title: "Milk Tarts",
    description: "Traditional South African favorite",
    image: pic13,
    items: [
      { name: "Large Milk Tart", price: "R100" },
      { name: "Mini Milk Tarts", price: "R85", description: "Per dozen" },
    ]
  },
  {
    title: "Cinnamon Rolls",
    description: "Freshly made with love",
    image: pic14,
    items: [
      { name: "Cinnamon Rolls with Cream Cheese & Pecan", price: "R200", description: "Per dozen" },
      { name: "Plain Cinnamon Rolls", price: "R120", description: "Per dozen" },
    ]
  },
  {
    title: "Falooda",
    description: "Traditional dessert drink",
    image: pic15,
    items: [
      { name: "Falooda", price: "R180", description: "Available in tray or individual servings (per dozen)" },
    ]
  },
];

export function Menu() {
  return (
    <section id="menu" className="py-20 bg-gradient-to-br from-pink-50/50 via-white to-purple-50/50">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="h-8 w-8 text-pink-500" />
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
              Our Menu
            </h2>
            <Sparkles className="h-8 w-8 text-purple-500" />
          </div>
          <p className="text-gray-600 text-lg">
            ✨ Explore our wide selection of frozen foods, savory treats, and delicious desserts ✨
          </p>
          <motion.p 
            animate={{ 
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
            className="text-sm text-pink-600 mt-2 font-medium"
          >
          
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuData.map((section, index) => (
            <MenuSection
              key={index}
              title={section.title}
              description={section.description}
              items={section.items}
              image={section.image}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}