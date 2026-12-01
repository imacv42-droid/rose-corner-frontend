import "./extras.css";
import { WishlistProvider } from "./WishlistContext.jsx";
import { CartProvider } from "./CartContext.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Services from "./components/Services.jsx";
import Shop from "./components/Shop.jsx";
import Craftsmanship from "./components/Craftsmanship.jsx";
import Testimonials from "./components/Testimonials.jsx";
import ConsultForm from "./components/ConsultForm.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat.jsx";
import Cart from "./components/Cart.jsx";

export default function App() {
  return (
    <WishlistProvider>
      <CartProvider>
        <Marquee />
        <Header />
        <Hero />
        <Services />
        <Shop />
        <Craftsmanship />
        <Testimonials />
        <ConsultForm />
        <Footer />
        <WhatsAppFloat />
        <Cart />
      </CartProvider>
    </WishlistProvider>
  );
}