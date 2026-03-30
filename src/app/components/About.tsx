import { User, Instagram, Heart } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { motion } from 'motion/react';

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
            About Lailahs
          </h2>
          <p className="text-gray-600 text-lg">
            A passion for homemade quality food, delivered with care
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Owner Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="border-2 border-pink-200 hover:shadow-lg hover:border-pink-300 transition-all duration-300 h-full">
              <CardContent className="p-6">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-3 mb-4"
                >
                  <div className="bg-gradient-to-br from-pink-100 to-purple-100 p-3 rounded-full">
                    <User className="h-6 w-6 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Sole Owner</h3>
                    <p className="text-gray-600">Shaziah Essa</p>
                  </div>
                </motion.div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Instagram className="h-4 w-4 text-pink-500" />
                  <a href="https://www.instagram.com/shaziah_essa?igsh=MzJ5ZzI5ZHlwOTZo" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition-colors">
                    @Shaziah Essa
                  </a>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Business Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="border-2 border-pink-200 hover:shadow-lg hover:border-pink-300 transition-all duration-300 h-full">
              <CardContent className="p-6">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="mb-4 flex items-center gap-2"
                >
                  <Heart className="h-5 w-5 text-pink-500 fill-current" />
                  <h3 className="font-bold text-lg">Follow Us</h3>
                </motion.div>
                <p className="text-gray-600 mb-4">Stay updated with our latest creations</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Instagram className="h-4 w-4 text-pink-500" />
                    <a href="https://www.instagram.com/__lailahs__?igsh=MTU5dzI3MnBtdHN3dA==" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition-colors">
                      @Lailahs
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <svg className="h-4 w-4 text-pink-500 fill-current" viewBox="0 0 24 24">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                    <a href="https://www.tiktok.com/@__lailahs__?_r=1&_t=ZS-956UiCSYyf4" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition-colors">
                      @Lailahs
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
