import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { FAQ } from './components/FAQ';
import { OrderForm } from './components/OrderForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Menu />
        <FAQ />
        <OrderForm />
      </main>
      <Footer />
    </div>
  );
}
