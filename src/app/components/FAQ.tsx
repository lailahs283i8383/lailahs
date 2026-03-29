import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { motion } from 'motion/react';
import { HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "How long will the food take to get ready?",
    answer: "All orders for frozen foods or platters take 2-3 days depending on the quantity of the order placed. Please plan ahead to ensure we can prepare your order with care!"
  },
  {
    question: "What is the cost of delivery?",
    answer: "Delivery is available via Uber Eats and will be strictly at the client's cost. We want to ensure you get your food while keeping costs transparent."
  },
  {
    question: "Where can I collect my order?",
    answer: "Collection points are available at Copesville and Northdale. We'll confirm the exact details when you place your order."
  },
  {
    question: "Can I customize my platter?",
    answer: "Absolutely! Our platters and boxes can be customized according to your specifications. Prices will vary depending on the items and quantity you choose. Just let us know what you need!"
  },
  {
    question: "Are items available frozen or fresh?",
    answer: "Most of our items like samoosas, moons, pies, and mini pizzas are available frozen so you can cook them fresh when you're ready."
  },
  {
    question: "What are your opening times?",
    answer: "We're open Monday to Thursday from 8:00-18:00, and Friday to Sunday from 10:00-16:00. Feel free to reach out during these hours!"
  }
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <HelpCircle className="h-8 w-8 text-pink-500" />
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
                Frequently Asked Questions
              </h2>
            </div>
            <p className="text-gray-600 text-lg">
              Got questions? We've got answers! ✨
            </p>
          </motion.div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <AccordionItem 
                  value={`item-${index}`} 
                  className="border-2 border-pink-100 rounded-lg px-6 hover:border-pink-300 transition-colors"
                >
                  <AccordionTrigger className="text-left hover:text-pink-600 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
