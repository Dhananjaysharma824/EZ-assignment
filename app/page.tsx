'use client';

import ContactForm from './components/ContactForm';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col">
      <Header />
      <Hero />
      <ContactForm />
      <Footer />
    </main>
  );
}

