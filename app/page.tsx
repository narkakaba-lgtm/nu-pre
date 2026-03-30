"use client";
import React, { useState, useRef } from "react";
import Link from "next/link";

type LangType = "fr" | "en" | "pt";

export default function Page() {
  const [lang, setLang] = useState<LangType>("fr");
  const [showFullWelcome, setShowFullWelcome] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // --- LIENS OFFICIELS (LOGO, VIDÉO, AUDIO) ---
  const logoUrl = "https://i.postimg.cc/fL504XYC/IMG_20260324_WA0006.jpg";
  const videoUrl = "https://www.youtube.com/embed/oV_5lKCzmWQ?autoplay=0&controls=1";
  const audioUrl = "/nuu.mp3";

  const whatsappMain = "243994237393";
  const whatsappTowart = "243975646462";

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) { audioRef.current.pause(); } 
      else { audioRef.current.play(); }
      setIsPlaying(!isPlaying);
    }
  };

  const translations = {
    fr: {
      login: "Connexion", signup: "S'inscrire", heroTitle: "Devenez", heroSpan: "More Aware",
      heroSlogan: "Une plateforme structurée pour explorer le RealSide et dépasser les limites habituelles.",
      explore: "Explorer les NU-Books", accessBook: "Accéder au NU-Book",
      welcomeTitle: "BIENVENUE À LA NU*PRÉSENTATION",
      welcomeContent: `La NU*PRÉSENTATION EST une Approche Unique conçue pour dépasser les Systèmes Traditionnels de pensée, de croyance et de programmation. Elle ne relève ni d’une religion ni d’une spiritualité classique, et ne repose sur aucun culte, rituel, prière ou structure hiérarchique.

Ici, il n’y a aucun maître à suivre ni doctrine à adopter : seulement une ouverture vers une compréhension directe et autonome. Chacun est invité à découvrir par lui‑même, sans contrainte ni dogme qui EST Invisible (REALLL*AWARENISSS).

Créée par DUANE GREAT WRITER SEEER, la NU*PRÉSENTATION offre une Nouvelle manière de Percevoir et d’expérimenter la RÉALLLITÉ en mettant l’accent sur l’AWARENISSS.

Au cœur de la NUPRÉSENTATION se trouve le NU*UUU’, un SON RÉEL, LIBRE de UNUVERSALLL. Accessible à tous et à chanter à tout moment, il favorise une Ouverture REALLL des Visions de Rêves la Nuit et une Perception Réelle de YU, votre REALLL AWARENISSS qui possède Cinq Corps.

Chanter le NU*UUU’ facilite l’accès aux Expériences du RealSide et aux interactions avec les REALLL GUIDES UNUVERSALLL.

Le Cadeau : DUANE et REALLLGUIDES UNUVERSALLL vous aideront à épuiser votre charge Karmique au Cours de cette Vie.`,
      donsTitle: "NU*DONS", donsDesc: "Soutien aux projets humanitaires et écologiques. Nous nous concentrons sur la Nourriture Réelle, l’Air Pur et l’Eau Propre.",
      copyright: "© 2026 Nuprésentation. Tous droits réservés.",
      book1: "NU*Book 1 : DU HIER À AUJOURD'HUI", book2: "NU*Book 2 : LES ÉTAPES POUR DEVENIR LIBRE",
      book3: "NU*Book 3 : LE NUWAVISSS DE PURE SINCÉRITÉ", book4: "NU*Book 4 : LES AVENTURES ROMANTIQUES DE DUANE ET REBISAR",
      book5: "NU*Book 5 : LE NUWAVISSS", book6: "NU*Book 6 : TES VISIONS DE RÊVES",
      book7: "NU*Book 7 : REBISAR ET LES GUIDES D'ORÉS", book8: "NU*Book 8 : L'ÎLE AU CIEL BLEU",
      book9: "NU*Book 9 : LA REALLL HISTOIRE DE REBISAR ET PALL",
    },
    en: {
      login: "Login", signup: "Sign Up", heroTitle: "Become", heroSpan: "More Aware",
      heroSlogan: "A structured platform to explore the RealSide.",
      explore: "Explore NU-Books", accessBook: "Access NU-Book",
      welcomeTitle: "WELCOME TO NU*PRESENTATION",
      welcomeContent: `NU*PRESENTATION IS a Unique Approach designed to go beyond traditional systems of thought, belief, and programming.

Here, there is no master to follow nor doctrine to adopt: only an opening to direct and autonomous understanding.

Created by DUANE GREAT WRITER SEEER, NU*PRESENTATION offers a new way to perceive and experience REALITY with a focus on AWARENESS.

At the core is NU*UUU’, a REAL SOUND, FREE of the UNIVERSE. Accessible to all and to sing anytime, it promotes real opening of Night Dream Visions and a true perception of YU, your REAL AWARENESS with Five Bodies.

Singing NU*UUU’ facilitates access to RealSide Experiences and interactions with the REAL GUIDES OF THE UNIVERSE.

The Gift: DUANE and the REAL GUIDES help you exhaust your karmic load during this life.`,
      donsTitle: "NU*DONATIONS", donsDesc: "Support for humanitarian and ecological projects.",
      copyright: "© 2026 Nuprésentation. All rights reserved.",
      book1: "NU*Book 1: FROM YESTERDAY TO TODAY", book2: "NU*Book 2: THE STEPS TO BECOMING FREE",
      book3: "NU*Book 3: THE NUWAVISSS OF PURE SINCERITY", book4: "NU*Book 4: THE ROMANTIC ADVENTURES OF DUANE AND REBISAR",
      book5: "NU*Book 5: THE NUWAVISSS", book6: "NU*Book 6: YOUR DREAM VISIONS",
      book7: "NU*Book 7: REBISAR AND THE GOLDEN GUIDES", book8: "NU*Book 8: THE BLUE SKY ISLAND",
      book9: "NU*Book 9: THE REALLL STORY OF REBISAR AND PALL",
    },
    pt: {
      login: "Entrar", signup: "Cadastrar-se", heroTitle: "Torne-se", heroSpan: "More Aware",
      heroSlogan: "Uma plataforma estruturada para explorar o RealSide.",
      explore: "Explorar NU-Books", accessBook: "Acessar NU-Book",
      welcomeTitle: "BEM-VINDO À NU*PRÉSENTATION",
      welcomeContent: `A NU*PRÉSENTATION É uma Abordagem Única projetada para ir além dos sistemas tradicionais de pensamento, crença e programação.

Aqui, não há mestre a seguir nem doutrina a adotar: apenas uma abertura para compreensão direta e autônoma.

Criada por DUANE GREAT WRITER SEEER, a NU*PRESENTATION oferece uma nova maneira de perceber e experimentar a REALIDADE com foco na AWARENESS.

No núcleo está o NU*UUU’, um SOM REAL, LIVRE do UNIVERSO. Acessível a todos e para cantar a qualquer momento, promove a abertura real das Visões de Sonhos Noturnos e uma percepção verdadeira de YU, sua REAL AWARENESS com Cinco Corpos.

Cantar NU*UUU’ facilita o acesso às Experiências do RealSide e interações com os GUIAS REAIS DO UNIVERSO.

O Presente: DUANE e os GUIAS REAIS ajudam a esgotar sua carga kármica durante esta vida.`,
      donsTitle: "NU*DOAÇÕES", donsDesc: "Apoio a projetos humanitários e ecológicos.",
      copyright: "© 2026 Nuprésentation. Todos os direitos reservados.",
      book1: "NU*Book 1: DE ONTEM PARA HOJE", book2: "NU*Book 2: AS ETAPAS PARA TORNAR-SE LIVRE",
      book3: "NU*Book 3: O NUWAVISSS DE PURA SINCERIDADE", book4: "NU*Book 4: AS AVENTURAS ROMÂNTICAS DE DUANE E REBISAR",
      book5: "NU*Book 5: O NUWAVISSS", book6: "NU*Book 6: SUAS VISÕES DE SONHOS",
      book7: "NU*Book 7: REBISAR E OS GUIAS DE OURO", book8: "NU*Book 8: A ILHA DO CÉU AZUL",
      book9: "NU*Book 9: A REALLL HISTÓRIA DE REBISAR E PALL",
    }
  };

  const t = translations[lang];

  const books = [
    { id: 1, key: "book1", img: "https://i.postimg.cc/gJ4M4wcx/IMG_20260109_WA0000(1).jpg" },
    { id: 2, key: "book2", img: "https://i.postimg.cc/Bb6mzqtD/IMG_20260109_WA0001.jpg" },
    { id: 3, key: "book3", img: "https://i.postimg.cc/vTB0KQDf/IMG_20260109_WA0008.jpg" },
    { id: 4, key: "book4", img: "https://i.postimg.cc/3wH2G27T/IMG-20260327-WA0004.jpg" },
    { id: 5, key: "book5", img: "https://i.postimg.cc/8c5ZY1sv/IMG_20260109_WA0010.jpg" },
    { id: 6, key: "book6", img: "https://i.postimg.cc/x8C6Z0qp/IMG_20260109_WA0003(1).jpg" },
    { id: 7, key: "book7", img: "https://i.postimg.cc/sxXTLV1J/IMG_20260109_WA0004.jpg" },
    { id: 8, key: "book8", img: "https://i.postimg.cc/PJRSsB8z/IMG_20260109_WA0005.jpg" },
    { id: 9, key: "book9", img: "https://i.postimg.cc/2yK0RPBG/IMG_20260109_WA0006.jpg" },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#87CEEB] via-[#00BFFF] to-[#008080] text-slate-900 scroll-smooth selection:bg-yellow-300">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur shadow-md py-4 px-6 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <img src={logoUrl} alt="Logo" className="h-10 w-auto hover:scale-110 transition-transform cursor-pointer" onClick={() => window.scrollTo(0,0)} />
          <div className="hidden lg:flex gap-6 text-[10px] font-black uppercase tracking-widest text-blue-950">
            <a href="#welcome" className="hover:text-blue-600 transition">Présentation</a>
            <a href="#books" className="hover:text-blue-600 transition">NU*Books</a>
            <a href="#dons" className="hover:text-blue-600 transition">NU*Dons</a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={toggleAudio} className={`px-4 py-2 rounded-full text-[10px] font-black uppercase transition-all shadow-md ${isPlaying ? 'bg-yellow-400 animate-pulse' : 'bg-blue-900 text-white'}`}>
            {isPlaying ? "SON NU* ON" : "SON NU* OFF"}
          </button>

          <div className="bg-black/5 p-1 rounded-full flex gap-1 text-[10px] font-bold">
            {["fr", "en", "pt"].map((l) => (
              <button key={l} onClick={() => setLang(l as LangType)} className={`px-3 py-1 rounded-full uppercase ${lang === l ? "bg-white shadow-sm" : "opacity-40"}`}>{l}</button>
            ))}
          </div>

          {/* Login / Signup */}
          <Link href="/login" className="bg-blue-950 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase shadow-lg hover:bg-blue-800 transition">
            {t.login}
          </Link>
          <Link href="/signup" className="bg-blue-950 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase shadow-lg hover:bg-blue-800 transition">
            {t.signup}
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <header className="pt-48 pb-20 px-6 text-center max-w-6xl mx-auto flex flex-col items-center">
        <h1 className="text-6xl md:text-9xl font-black text-yellow-400 mb-8 uppercase tracking-tighter leading-none drop-shadow-2xl">
          {t.heroTitle} <br/> <span className="text-white italic underline decoration-white/20">{t.heroSpan}</span>
        </h1>
        
        <div className="mb-12 relative group">
          <div className="absolute -inset-4 bg-white/20 rounded-full blur-2xl group-hover:bg-white/40 transition"></div>
          <img src={logoUrl} alt="Affiche" className="relative w-48 h-48 md:w-64 md:h-64 rounded-full border-8 border-white/30 shadow-2xl object-cover" />
        </div>

        <div className="w-full max-w-4xl rounded-[50px] overflow-hidden shadow-2xl border-8 border-white/20 bg-black aspect-video mb-12">
          <iframe className="w-full h-full" src={videoUrl} title="NU*Video" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
        </div>

        <p className="text-xl md:text-2xl text-blue-950 font-bold italic mb-10 max-w-3xl leading-relaxed">{t.heroSlogan}</p>
        <a href="#books" className="bg-white text-blue-950 px-12 py-5 rounded-full font-black uppercase tracking-tighter shadow-2xl hover:scale-105 transition-transform">{t.explore}</a>
      </header>

      {/* WELCOME */}
      <section id="welcome" className="max-w-5xl mx-auto py-24 px-6 bg-white/20 backdrop-blur-xl rounded-[60px] shadow-2xl mb-24 border border-white/20">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-10 text-center uppercase tracking-tighter italic underline decoration-yellow-400">{t.welcomeTitle}</h2>
        <div className={`relative overflow-hidden transition-all duration-700 ${showFullWelcome ? "max-h-[5000px]" : "max-h-[400px]"}`}>
          <div className="text-lg text-blue-950 font-semibold whitespace-pre-line leading-relaxed text-center px-4 md:px-10">{t.welcomeContent}</div>
          {!showFullWelcome && <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-sky-400/90 to-transparent"></div>}
        </div>
        <div className="text-center mt-12">
          <button onClick={() => setShowFullWelcome(!showFullWelcome)} className="bg-blue-950 text-white px-12 py-4 rounded-full font-black uppercase tracking-widest text-[12px] shadow-2xl">
            {showFullWelcome ? "Réduire" : "Lire la suite"}
          </button>
        </div>
      </section>

      {/* NU-BOOKS */}
      <section id="books" className="max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-5xl font-black text-white text-center mb-20 uppercase italic tracking-tighter underline decoration-yellow-400">Les NU*Books de Duane</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {books.map((book) => (
            <div key={book.id} className="bg-white/30 p-6 rounded-[40px] backdrop-blur shadow-2xl border border-white/20 group hover:bg-white/40 transition-all flex flex-col items-center">
              <div className="overflow-hidden rounded-2xl shadow-xl mb-6 border-4 border-white/10">
                <img src={book.img} className="w-full h-auto transform group-hover:scale-110 transition-transform duration-700" alt="Cover" />
              </div>
              <h3 className="text-center font-black text-blue-950 uppercase text-sm px-4 min-h-[50px] flex items-center leading-tight">{t[book.key as keyof typeof t]}</h3>
              <a href={`https://wa.me/${whatsappMain}`} target="_blank" rel="noopener noreferrer" className="mt-6 w-full bg-blue-950 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg text-center">{t.accessBook}</a>
            </div>
          ))}
        </div>
      </section>

      {/* NU-DONS */}
      <section id="dons" className="max-w-7xl mx-auto py-16 px-6 bg-white/20 backdrop-blur-xl rounded-[60px] shadow-2xl border border-white/20 mb-24">
        <h2 className="text-5xl font-black text-white text-center mb-10 uppercase italic tracking-tighter underline decoration-yellow-400">{t.donsTitle}</h2>
        <p className="text-center text-lg md:text-xl text-blue-950 font-semibold max-w-3xl mx-auto leading-relaxed">{t.donsDesc}</p>
        <div className="mt-12 flex justify-center gap-6">
          <a href={`https://wa.me/${whatsappMain}`} target="_blank" rel="noopener noreferrer" className="bg-green-500 hover:bg-green-600 text-white font-black px-8 py-4 rounded-full text-[12px] uppercase shadow-lg transition">{`Contacter via WhatsApp`}</a>
          <a href={`https://wa.me/${whatsappTowart}`} target="_blank" rel="noopener noreferrer" className="bg-green-500 hover:bg-green-600 text-white font-black px-8 py-4 rounded-full text-[12px] uppercase shadow-lg transition">{`Soutien alternatif`}</a>
        </div>
      </section>

      {/* AUDIO NU* */}
      <audio ref={audioRef} src={audioUrl} loop />

      {/* FOOTER */}
      <footer className="bg-white/30 backdrop-blur-xl py-6 text-center border-t border-white/20">
        <p className="text-[10px] text-blue-950 font-black">{t.copyright}</p>
      </footer>

    </main>
  );
}
