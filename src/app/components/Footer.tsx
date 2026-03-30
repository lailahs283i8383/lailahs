import { Mail, Phone, MapPin, Instagram, Clock, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
  <div className="container mx-auto px-4">
    <div className="grid md:grid-cols-4 gap-8">
      {/* Brand */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Heart className="h-6 w-6 text-pink-400 fill-current" />
          <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            Lailahs
          </h3>
        </div>
        <p className="text-gray-300 text-sm">
          Quality homemade food prepared with love and care for every occasion. ✨
        </p>
      </div>

      {/* Contact */}
      <div>
        <h4 className="font-bold mb-4 text-pink-300">Contact</h4>
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-2 text-gray-300">
            <Phone className="h-4 w-4 flex-shrink-0 text-pink-400" />
            <a href="tel:0723478999" className="hover:text-pink-300 transition-colors">
              072 347 8999
            </a>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Mail className="h-4 w-4 flex-shrink-0 text-pink-400" />
            <a href="mailto:lailahessack@gmail.com" className="hover:text-pink-300 transition-colors break-all">
              lailahessack@gmail.com
            </a>
          </div>
          <div className="flex items-start gap-2 text-gray-300">
            <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5 text-pink-400" />
            <span>Copesville & Northdale</span>
          </div>
        </div>
      </div>

      {/* Hours */}
      <div>
        <h4 className="font-bold mb-4 text-pink-300">Opening Hours</h4>
        <div className="space-y-2 text-sm text-gray-300">
          <div className="flex items-start gap-2">
            <Clock className="h-4 w-4 flex-shrink-0 mt-0.5 text-pink-400" />
            <div>
              <p>Mon - Thu: 8:00-18:00</p>
              <p>Fri - Sun: 10:00-16:00</p>
            </div>
          </div>
        </div>
      </div>

      {/* Social */}
      <div>
        <h4 className="font-bold mb-4 text-pink-300">Follow Us</h4>
        <div className="space-y-3">
          <a 
            href="https://www.instagram.com/__lailahs__?igsh=MTU5dzI3MnBtdHN3dA==" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gray-300 hover:text-pink-300 transition-colors"
          >
            <Instagram className="h-4 w-4 text-pink-400" />
            @Lailahs
          </a>
          <a 
            href="https://www.tiktok.com/@__lailahs__?_r=1&_t=ZS-956UiCSYyf4" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gray-300 hover:text-pink-300 transition-colors"
          >
            <svg className="h-4 w-4 fill-current text-pink-400" viewBox="0 0 24 24">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
            </svg>
            @Lailahs
          </a>
          <div className="pt-2 text-xs text-gray-500">
            <p>Owner: Shaziah Essa</p>
            <a 
              href="https://instagram.com/ShazIahEssa" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-pink-300 transition-colors"
            >
              @Shaziah Essa
            </a>
          </div>
        </div>
      </div>
    </div>

    <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
      <p>&copy; {new Date().getFullYear()} Lailahs. All rights reserved.</p>
      <p className="mt-2 text-xs flex items-center justify-center gap-1">
        Made with <Heart className="h-3 w-3 text-pink-400 fill-current inline" /> by Shaziah Essa
      </p>
    </div>
  </div>
</footer>
  );
}
