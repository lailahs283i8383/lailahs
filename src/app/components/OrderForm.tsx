import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Mail, Phone, MapPin, Send, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { motion } from 'motion/react';
import emailjs from '@emailjs/browser'; // <-- added

export function OrderForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    order: '',
    additionalInfo: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Send email using EmailJS
    emailjs
      .send(
        'service_qvuvu0m',       // <-- your EmailJS service ID
        'template_fadn88h',      // <-- your EmailJS template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          order: formData.order,
          additional_info: formData.additionalInfo,
          to_name: 'Lailah',      // optional
          to_email: 'lailahessackbusiness@gmail.com'
        },
        'cW-s92Iy4yL-p9Ter'       // <-- your EmailJS public key
      )
      .then(
        () => {
          alert('Thank you! Your order has been sent. We will get back to you within 24 hours.');
          setFormData({
            name: '',
            phone: '',
            email: '',
            order: '',
            additionalInfo: ''
          });
        },
        (error) => {
          console.error(error);
          alert('Ahh, something went wrong. Please try again.');
        }
      );
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="order" className="py-20 bg-gradient-to-br from-pink-50 via-white to-purple-50 relative overflow-hidden">
      {/* Decorative elements */}
      <motion.div 
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity,
          ease: "linear" 
        }}
        className="absolute top-10 right-10 text-pink-200 opacity-20"
      >
        <Heart className="h-32 w-32 fill-current" />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
              Place Your Order ✨
            </h2>
            <p className="text-gray-600 text-lg">
              Fill out the form below and we'll get back to you within 24 hours
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Contact Information Cards */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ scale: 1.05, rotate: 1 }}
              >
                <Card className="border-2 border-pink-200 hover:border-pink-300 transition-colors">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Phone className="h-5 w-5 text-pink-500" />
                      Phone
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <a href="tel:0723478999" className="text-gray-600 hover:text-pink-500 transition-colors">
                      072 347 8999
                    </a>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.05, rotate: -1 }}
              >
                <Card className="border-2 border-pink-200 hover:border-pink-300 transition-colors">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Mail className="h-5 w-5 text-pink-500" />
                      Email
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <a href="mailto:lailahessack@gmail.com" className="text-gray-600 hover:text-pink-500 transition-colors break-all">
                      lailahessack@gmail.com
                    </a>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.05, rotate: 1 }}
              >
                <Card className="border-2 border-pink-200 hover:border-pink-300 transition-colors">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-pink-500" />
                      Collection Points
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      Copesville<br />
                      Northdale
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card className="bg-gradient-to-br from-pink-50 to-purple-50 border-2 border-pink-200">
                  <CardContent className="pt-6">
                    <p className="text-sm text-gray-700">
                      <strong>Preparation Time:</strong><br />
                      2-3 days for frozen foods and platters (depending on quantity)
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Order Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:col-span-2"
            >
              <Card className="border-2 border-pink-200 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-pink-50 to-purple-50">
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-pink-500 fill-current" />
                    Order Form
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="Enter your name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="border-pink-200 focus:border-pink-400"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="072 347 8999"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="border-pink-200 focus:border-pink-400"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="johnsmith@gmail.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="border-pink-200 focus:border-pink-400"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="order">Your Order *</Label>
                      <Textarea
                        id="order"
                        name="order"
                        placeholder="Place your order"
                        required
                        rows={8}
                        value={formData.order}
                        onChange={handleChange}
                        className="resize-y border-pink-200 focus:border-pink-400"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="additionalInfo">Additional Information</Label>
                      <Textarea
                        id="additionalInfo"
                        name="additionalInfo"
                        placeholder="Any special requests, dietary requirements, or questions?"
                        rows={4}
                        value={formData.additionalInfo}
                        onChange={handleChange}
                        className="resize-y border-pink-200 focus:border-pink-400"
                      />
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button 
                        type="submit" 
                        className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-lg py-6 shadow-lg"
                      >
                        <Send className="mr-2 h-5 w-5" />
                        Send Order ✨
                      </Button>
                    </motion.div>

                   
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}