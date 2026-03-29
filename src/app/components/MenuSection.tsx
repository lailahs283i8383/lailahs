import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { motion } from 'motion/react';

interface MenuItem {
  name: string;
  price: string;
  description?: string;
}

interface MenuSectionProps {
  title: string;
  description: string;
  items: MenuItem[];
  image: string;
  index?: number;
}

export function MenuSection({ title, description, items, image, index = 0 }: MenuSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-2 border-pink-100 hover:border-pink-300 h-full">
        {/* Image */}
        <div className="h-48 overflow-hidden relative group">
          <motion.img 
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
            src={image} 
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
        
        <CardHeader>
          <CardTitle className="text-2xl bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            {title}
          </CardTitle>
          <p className="text-sm text-gray-600">{description}</p>
        </CardHeader>
        
        <CardContent>
          <ul className="space-y-3">
            {items.map((item, idx) => (
              <motion.li 
                key={idx} 
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="flex justify-between items-start border-b border-pink-100 pb-2 last:border-0"
              >
                <div className="flex-1">
                  <span className="font-medium text-gray-800">{item.name}</span>
                  {item.description && (
                    <p className="text-xs text-gray-500 mt-1">{item.description}</p>
                  )}
                </div>
                <span className="text-pink-600 font-bold ml-4 flex-shrink-0">{item.price}</span>
              </motion.li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
}