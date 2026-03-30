"use client";
import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

type LangType = 'fr' | 'en' | 'pt';

export default function Dashboard() {
  const [lang, setLang] = useState<LangType>('fr');
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Traductions
  const translations = {
    fr: {
      loading: "chargement de la réalité...",
      balance: "solde actuel",
      affiliates: "partages",
      affiliateLink: "votre lien d'affiliation",
      withdraw: "Demander un retrait",
      logout: "sortir",
      access: "accéder",
      copied: "lien copié !",
      inactive: "Votre compte n'est pas encore activé. Veuillez contacter l'administrateur.",
      withdrawMessage: (balance: number) => `Bonjour, je souhaite demander un retrait de mon solde actuel (${balance} USD).`,
      coursesEmpty: "Aucun cours disponible pour le moment."
    },
    en: {
      loading: "loading reality...",
      balance: "current balance",
      affiliates: "shares",
      affiliateLink: "your affiliate link",
      withdraw: "Request withdrawal",
      logout: "logout",
      access: "access",
      copied: "link copied!",
      inactive: "Your account is not active yet. Please contact the administrator.",
      withdrawMessage: (balance: number) => `Hello, I want to request a withdrawal of my current balance (${balance} USD).`,
      coursesEmpty: "No courses available at the moment."
    },
    pt: {
      loading: "carregando a realidade...",
      balance: "saldo atual",
      affiliates: "compartilhamentos",
      affiliateLink: "seu link de afiliado",
      withdraw: "Solicitar retirada",
      logout: "sair",
      access: "acessar",
      copied: "link copiado!",
      inactive: "Sua conta ainda não está ativa. Por favor, contate o administrador.",
      withdrawMessage: (balance: number) => `Olá, quero solicitar a retirada do meu saldo atual (${balance} USD).`,
      coursesEmpty: "Nenhum curso disponível no momento."
    }
  };

  const t = translations[lang];

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/login'); return; }
      setUser(user);

      const { data: profileData, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();

      if (profileError || !profileData) {
        setProfile(null);
      } else {
        setProfile(profileData);
      }

      const { data: coursesData } = await supabase
        .from('courses')
        .select('*')
        .order('id', { ascending: true });

      setCourses(coursesData || []);
      setLoading(false);
    };
    fetchData();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center font-black italic lowercase text-blue-950">
      {t.loading}
    </div>
  );

  // Si le profil n'existe pas ou n'est pas activé
  if (!profile || !profile.is_active) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center font-black italic lowercase text-blue-950 text-center p-6">
        <p>{t.inactive}</p>
        <button onClick={handleLogout} className="mt-6 px-4 py-2 bg-blue-950 text-white rounded-xl font-bold">
          {t.logout}
        </button>
      </div>
    );
  }

  const affLink = `https://nupresentation.org/${profile.affiliate_code}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#87CEEB] via-[#00BFFF] to-[#008080] p-6 font-sans">

      {/* Sélecteur de langue */}
      <div className="flex justify-end gap-2 mb-6">
        {(['fr','en','pt'] as LangType[]).map(l => (
          <button 
            key={l} 
            onClick={() => setLang(l)}
            className={`px-3 py-1 rounded-full font-bold ${lang===l ? 'bg-blue-950 text-white' : 'bg-white/20 text-blue-950'}`}
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Dashboard Stats */}
      <nav className="flex flex-wrap justify-between items-center bg-white/20 backdrop-blur-xl p-6 rounded-2xl mb-12 gap-6 shadow-lg">
        <div className="text-left">
          <p className="text-[10px] font-black uppercase opacity-40 italic mb-1">{profile.full_name}</p>
          <h1 className="text-2xl font-black text-blue-950 lowercase italic leading-none">Dashboard</h1>
        </div>

        <div className="flex gap-6 items-center">
          <div className="text-center bg-white/20 backdrop-blur-xl p-4 rounded-2xl shadow-lg">
            <p className="text-[9px] font-black uppercase opacity-40 mb-1">{t.balance}</p>
            <p className="text-2xl font-black text-blue-950">{profile.balance || 0} USD</p>
          </div>

          <div className="text-center bg-white/20 backdrop-blur-xl p-4 rounded-2xl shadow-lg">
            <p className="text-[9px] font-black uppercase opacity-40 mb-1">{t.affiliates}</p>
            <p className="text-2xl font-black text-blue-950">{profile.affiliate_count || 0}</p>
          </div>

          <div className="bg-blue-950 text-white p-4 rounded-2xl flex flex-col items-center shadow-lg">
            <p className="text-[8px] font-black uppercase opacity-60 mb-2 italic">{t.affiliateLink}</p>
            <button
              onClick={() => { navigator.clipboard.writeText(affLink); alert(t.copied); }}
              className="text-[10px] font-bold border-b border-white/30 lowercase italic pb-1"
            >
              copier
            </button>
          </div>

          <a
            href={`https://wa.me/243994237393?text=${encodeURIComponent(t.withdrawMessage(profile.balance))}`}
            target="_blank"
            className="bg-green-500 text-white px-4 py-2 rounded-xl text-[10px] font-black lowercase italic hover:bg-green-600 transition-all"
          >
            {t.withdraw}
          </a>

          <button onClick={handleLogout} className="text-blue-950/40 hover:text-blue-950 font-black text-[10px] uppercase tracking-widest transition-all">
            {t.logout}
          </button>
        </div>
      </nav>

      {/* Cours */}
      <main className="space-y-12">
        {courses.length === 0 ? (
          <p className="text-white italic font-black">{t.coursesEmpty}</p>
        ) : (
          courses.map(course => (
            <div key={course.id} className="group bg-white/20 backdrop-blur-md p-4 rounded-2xl shadow-md">
              <img src={course.cover} alt={course.title} className="rounded-xl mb-2"/>
              <p className="text-[10px] font-black text-blue-950 opacity-40 uppercase italic">{course.title}</p>
              <p className="text-xl font-black text-blue-950 lowercase italic">{course.episode}</p>
              <button className="mt-2 px-3 py-1 bg-blue-950 text-white rounded-xl text-[10px] font-bold lowercase italic">
                {t.access}
              </button>
            </div>
          ))
        )}
      </main>

    </div>
  );
}
