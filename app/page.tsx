"use client";

import React, { useState } from "react";
import House from '@/images/house2 (2).jpg'
import { motion, Variants } from "framer-motion";
import { 
  Menu, X, Lightbulb, Compass, Hammer, Leaf, 
  Building2, CheckCircle2, Award, Globe, Users,
  MessageSquare, PenTool, Layers, HardHat, Key, HeartHandshake,
  Phone, Mail, MapPin, Clock,
  Factory,
  MessageCircle,
} from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import Image from "next/image";
import Hero from "./src/header";
import FeaturedProject from "./src/Featured";

// Color Palette Constants to match the image
const colors = {
  primary: "#111111",      // Charcoal/Black
  accent: "#7c5e43",       // Earthy Brown
  accentHover: "#654d36",  // Darker Brown
  bgLight: "#fcfbfa",      // Off-white/Cream
};

// Framer Motion Animation Variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans antialiased selection:bg-[#7c5e43] selection:text-white">
      
      {/* 1. HEADER / NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-[#111111] flex items-center justify-center rotate-45 transition-transform group-hover:rotate-90 duration-300">
              <div className="w-3 h-3 bg-white -rotate-45" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-lg tracking-widest text-[#111111]">NEXARCH</span>
              <span className="text-[10px] tracking-[0.25em] text-gray-500 uppercase">Arquitetos</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            {["Início", "Sobre", "Projetos", "Serviços", "Processo", "Contato"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-[#111111] hover:text-[#7c5e43] transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#7c5e43] hover:after:w-full after:transition-all">
                {item}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button className="bg-[#111111] text-white text-xs font-semibold tracking-widest px-6 py-3 uppercase hover:bg-[#7c5e43] transition-colors duration-300">
              Entre em Contato
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-[#111111] p-2">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-20 left-0 right-0 bg-white border-b border-gray-200 px-6 py-6 flex flex-col gap-4 text-center shadow-lg"
          >
            {["Início", "Sobre", "Projetos", "Serviços", "Processo", "Contato"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setIsOpen(false)}
                className="text-base font-medium py-2 border-b border-gray-50 last:border-none"
              >
                {item}
              </a>
            ))}
            <button className="bg-[#111111] text-white text-xs font-semibold tracking-widest px-6 py-3 uppercase mt-2">
              Entre em Contato
            </button>
          </motion.div>
        )}
      </header>

      {/* 2. HERO SECTION */}
    <Hero/>

      {/* 3. OUR APPROACH SECTION */}
      <section id="about" className="py-24 bg-[#fcfbfa]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-gray-400 font-bold block mb-3">Nossa Abordagem</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Projetar. Planejar. Construir. Aperfeiçoar.</h2>
            <div className="w-12 h-[2px] bg-[#7c5e43] mx-auto mt-4" />
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-gray-200/60 bg-white shadow-sm"
          >
            {[
              { icon: Lightbulb, title: "Design Atencioso", desc: "Combinamos criatividade e funcionalidade para criar espaços adaptados à sua visão." },
              { icon: Compass, title: "Planejamento Inteligente", desc: "Cada detalhe é cuidadosamente planejado para eficiência e propósito." },
              { icon: Hammer, title: "Construção de Qualidade", desc: "Garantimos os mais altos padrões em materiais e mão de obra." },
              { icon: Leaf, title: "Espaços Atemporais", desc: "Nossos projetos são construídos para inspirar hoje e permanecer relevantes por gerações." }
            ].map((approach, index) => (
              <motion.div 
                key={index} 
                variants={fadeInUp}
                className="p-8 md:p-10 flex flex-col items-center text-center border-b md:border-b-0 md:border-r last:border-none border-gray-200/60 hover:bg-[#fcfbfa]/50 transition-colors group"
              >
                <div className="w-14 h-14 rounded-full border border-gray-100 flex items-center justify-center mb-6 bg-white shadow-sm text-[#7c5e43] group-hover:bg-[#7c5e43] group-hover:text-white transition-all duration-300">
                  <approach.icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-bold mb-3 tracking-tight">{approach.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{approach.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. FEATURED PROJECT SECTION */}
     <FeaturedProject/>

      {/* 5. STATISTICS BANNER */}
      <section className="py-16 bg-[#fcfbfa] border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-center"
          >
            {[
              { icon: Building2, stat: "10+", label: "Anos de Experiência" },
              { icon: CheckCircle2, stat: "250+", label: "Projetos Concluídos" },
              { icon: Users, stat: "98%", label: "Satisfação do Cliente" },
              { icon: Award, stat: "20+", label: "Prêmios Ganhos" },
              { icon: Globe, stat: "5", label: "Países Atendidos" }
            ].map((item, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="flex flex-col items-center">
                <div className="text-[#7c5e43] mb-3">
                  <item.icon size={24} strokeWidth={1.5} />
                </div>
                <span className="text-3xl font-bold text-[#111111] mb-1">{item.stat}</span>
                <span className="text-xs tracking-wider text-gray-500 font-medium uppercase">{item.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. OUR PROCESS SECTION */}
      <section id="process" className="py-24 bg-[#111111] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-xs uppercase tracking-[0.3em] text-[#7c5e43] font-bold block mb-3">Nosso Processo</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Do Conceito à Criação</h2>
            <div className="w-12 h-[2px] bg-[#7c5e43] mx-auto mt-4" />
          </div>

          {/* Timeline Layout */}
          <div className="relative">
            {/* Horizontal Timeline Line for Desktop */}
            <div className="hidden lg:block absolute top-[44px] left-[5%] right-[5%] h-[1px] bg-neutral-800" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-6 relative z-10">
              {[
                { step: "01", icon: MessageSquare, title: "Consulta", desc: "Compreendendo suas necessidades e visão." },
                { step: "02", icon: PenTool, title: "Design Conceitual", desc: "Criando ideias iniciais e conceitos de design." },
                { step: "03", icon: Layers, title: "Desenvolvimento do Design", desc: "Refinando o design com cada detalhe." },
                { step: "04", icon: HardHat, title: "Construção", desc: "Dando vida ao design com precisão." },
                { step: "05", icon: Key, title: "Entrega do Projeto", desc: "Entregando um espaço pronto para desfrutar." },
                { step: "06", icon: HeartHandshake, title: "Suporte Contínuo", desc: "Estamos aqui para você, mesmo após a conclusão." }
              ].map((proc, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Step Bubble Icon */}
                  <div className="w-22 h-22 mb-4 relative flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#7c5e43] group-hover:border-[#7c5e43] group-hover:bg-[#7c5e43] group-hover:text-white transition-all duration-300 shadow-xl">
                      <proc.icon size={20} strokeWidth={1.5} />
                    </div>
                  </div>
                  
                  {/* Number & Text */}
                  <span className="text-xs font-mono font-bold tracking-widest text-[#7c5e43] uppercase mb-1">{proc.step}</span>
                  <h3 className="text-base font-bold tracking-tight text-white mb-2 group-hover:text-[#7c5e43] transition-colors">{proc.title}</h3>
                  <p className="text-neutral-400 text-xs leading-relaxed px-2">{proc.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer id="contact" className="bg-[#0b0b0b] text-white pt-20 pb-8 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16">
          
          {/* Col 1: About & Socials */}
          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-white flex items-center justify-center rotate-45">
                <div className="w-2.5 h-2.5 bg-[#111111] -rotate-45" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-base tracking-widest text-white">NEXARCH</span>
                <span className="text-[9px] tracking-[0.25em] text-neutral-500 uppercase">Arquitetos</span>
              </div>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Somos uma equipe apaixonada de arquitetos e designers criando espaços que inspiram e elevam a vida cotidiana.
            </p>
            <div className="flex items-center gap-3">
              {[Factory, MessageCircle, FaInstagram].map((Icon, idx) => (
                <a key={idx} href="#" className="w-8 h-8 rounded-full border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white transition-colors">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-[#7c5e43] font-bold">Links Rápidos</h4>
            <ul className="space-y-2 text-xs text-neutral-400 font-medium">
              {["Início", "Sobre Nós", "Projetos", "Serviços", "Nosso Processo", "Contato"].map((link) => (
                <li key={link}><a href={`#${link.toLowerCase().replace(" ", "")}`} className="hover:text-white transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-[#7c5e43] font-bold">Serviços</h4>
            <ul className="space-y-2 text-xs text-neutral-400 font-medium">
              {["Arquitetura Residencial", "Arquitetura Comercial", "Design de Interiores", "Design de Paisagismo", "Renovação"].map((service) => (
                <li key={service}><a href="#" className="hover:text-white transition-colors">{service}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-[#7c5e43] font-bold">Entre em Contato</h4>
            <ul className="space-y-3 text-xs text-neutral-400">
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-[#7c5e43]" />
                <span>+1 (123) 456-7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-[#7c5e43]" />
                <span>hello@nexarch.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-[#7c5e43] mt-0.5" />
                <span>Rua do Design, 123,<br />São Paulo, SP 01000-000</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={14} className="text-[#7c5e43]" />
                <span>Seg - Sex: 9h - 18h</span>
              </li>
            </ul>
          </div>

          {/* Col 5: Thumbnail Image */}
          <div className="lg:col-span-2 flex items-center justify-start lg:justify-end">
            <div className="w-full max-w-[160px] aspect-[4/3] bg-neutral-900 overflow-hidden shadow-md">
              <Image 
                src={House} 
                alt="Interior Space" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-neutral-900/60 text-center text-[11px] text-neutral-500 font-medium">
          © 2026 NEXARCH Arquitetos. Todos os Direitos Reservados.
        </div>
      </footer>

    </div>
  );
}