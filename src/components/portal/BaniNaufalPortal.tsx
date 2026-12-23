"use client";

import { useEffect, useState } from "react";
import {
  BRAND_ASSETS,
  CALENDAR_META,
  GALLERY_SLIDES,
  HADITS_LIST,
  PASAREAN_CONFIG,
  STAT_CARDS,
  UPCOMING_AGENDA,
  type CalendarSystem,
} from "./data";
import { HeroMihrabArt, KhazanahBookArt, PasareanMiniMapArt } from "./HeroArt";
import { PortalModals, type ActiveModal } from "./Modals";

const CALENDAR_SYSTEMS: CalendarSystem[] = ["Masehi", "Hijriah", "Jawa"];

export function BaniNaufalPortal() {
  const [haditsIndex, setHaditsIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [calendarSystem, setCalendarSystem] =
    useState<CalendarSystem>("Masehi");
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  useEffect(() => {
    const slideTimer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % GALLERY_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(slideTimer);
  }, []);

  useEffect(() => {
    const haditsTimer = window.setInterval(() => {
      setHaditsIndex((prev) => (prev + 1) % HADITS_LIST.length);
    }, 10000);
    return () => window.clearInterval(haditsTimer);
  }, []);

  const currentHadits = HADITS_LIST[haditsIndex];
  const currentSlide = GALLERY_SLIDES[slideIndex];
  const currentCalendar = CALENDAR_META[calendarSystem];

  const handlePrevSlide = () => {
    setSlideIndex(
      (prev) => (prev - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length
    );
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % GALLERY_SLIDES.length);
  };

  const handleNextHadits = () => {
    setHaditsIndex((prev) => (prev + 1) % HADITS_LIST.length);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen keraton-pattern text-on-surface flex flex-col overflow-x-clip">
      {/* Desktop Floating Pill Navbar */}
      <div className="hidden md:flex fixed top-4 inset-x-0 z-50 justify-center px-4 pointer-events-none">
        <header className="pointer-events-auto rounded-full px-3 py-1.5 bg-header-ink/75 backdrop-blur-xl border border-white/15 shadow-[0_12px_32px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.22)] flex items-center gap-2 lg:gap-3 max-w-[calc(100vw-2rem)]">
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 pl-1 pr-1.5 py-0.5 rounded-full text-left group shrink-0"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden bg-header-ink border border-accent-ui/40 shadow-md shadow-accent-ui/20 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Bani Naufal"
                src={BRAND_ASSETS.logo}
                draggable={false}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0 leading-tight">
              <span className="font-serif font-bold text-sm lg:text-base text-on-surface tracking-tight whitespace-nowrap block">
                Bani Naufal
              </span>
              <span className="hidden xl:block text-[10px] font-medium tracking-wider uppercase text-accent-ui/90">
                Pustaka Nasab
              </span>
            </div>
          </button>

          <nav
            aria-label="Navigasi Utama"
            className="relative flex items-center gap-0.5 lg:gap-1"
          >
            <button
              type="button"
              onClick={scrollToTop}
              className="relative z-10 px-2.5 lg:px-3.5 py-1.5 rounded-full font-label-lg text-xs lg:text-[13px] font-semibold flex items-center gap-1.5 whitespace-nowrap transition-all duration-200 text-accent-glow bg-gradient-to-r from-gold-bright/25 to-primary/15 border border-gold-bright/45 shadow-[0_0_15px_rgba(212,175,55,0.25)]"
            >
              <span className="material-symbols-outlined text-[17px]">home</span>
              <span>Beranda</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveModal("login")}
              className="relative z-10 px-2.5 lg:px-3.5 py-1.5 border border-transparent rounded-full font-label-lg text-xs lg:text-[13px] font-semibold flex items-center gap-1.5 whitespace-nowrap transition-all duration-200 text-on-surface-variant hover:bg-gold-bright/12 hover:text-accent-glow hover:border-gold-bright/30 hover:shadow-[0_0_12px_rgba(212,175,55,0.18)]"
            >
              <span className="material-symbols-outlined text-[17px]">
                account_tree
              </span>
              <span className="lg:hidden">Silsilah</span>
              <span className="hidden lg:inline">Bagan Silsilah</span>
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setActiveModal("login")}
              className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-accent-ui to-gold-bright text-header-ink font-label-lg text-xs lg:text-[13px] font-bold shadow-md shadow-accent-ui/20 hover:brightness-105 flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[17px]">login</span>
              <span>Login</span>
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Fixed Top Bar */}
      <header className="md:hidden fixed top-0 inset-x-0 z-50 h-14 bg-header-ink/85 backdrop-blur-xl border-b border-white/12 px-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={scrollToTop}
          className="flex items-center gap-2 text-left min-w-0 shrink"
        >
          <div className="w-8 h-8 rounded-full overflow-hidden bg-header-ink border border-accent-ui/40 shadow-md shadow-accent-ui/20 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Bani Naufal"
              src={BRAND_ASSETS.logo}
              draggable={false}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-serif font-bold text-base text-on-surface tracking-tight whitespace-nowrap truncate">
            Bani Naufal
          </span>
        </button>
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setActiveModal("login")}
            className="px-3.5 min-h-[44px] h-9 rounded-full bg-gradient-to-r from-accent-ui to-gold-bright text-header-ink font-label-lg text-xs font-bold shadow-md shadow-accent-ui/20 flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">login</span>
            <span>Login</span>
          </button>
        </div>
      </header>

      {/* Mobile Bottom Floating Pill Nav */}
      <nav
        aria-label="Navigasi Cepat Seluler"
        className="md:hidden fixed bottom-3 inset-x-3 z-50 rounded-full bg-header-ink/85 backdrop-blur-xl border border-white/15 shadow-2xl p-1.5"
      >
        <div className="relative flex items-center w-full">
          <button
            type="button"
            onClick={scrollToTop}
            className="relative z-10 flex-1 min-w-0 min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 rounded-full transition-all duration-200 text-accent-glow bg-gradient-to-r from-gold-bright/25 to-primary/15 border border-gold-bright/45 shadow-[0_0_15px_rgba(212,175,55,0.25)]"
          >
            <span className="material-symbols-outlined text-[20px]">home</span>
            <span className="text-[10px] font-semibold tracking-tight truncate max-w-full">
              Beranda
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveModal("login")}
            className="relative z-10 flex-1 min-w-0 min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 border border-transparent rounded-full transition-all duration-200 text-on-surface-variant hover:bg-gold-bright/12 hover:text-accent-glow"
          >
            <span className="material-symbols-outlined text-[20px]">
              account_tree
            </span>
            <span className="text-[10px] font-semibold tracking-tight truncate max-w-full">
              Silsilah
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveModal("login")}
            className="relative z-10 flex-1 min-w-0 min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 border border-transparent rounded-full transition-all duration-200 text-on-surface-variant hover:bg-gold-bright/12 hover:text-accent-glow"
          >
            <span className="material-symbols-outlined text-[20px]">login</span>
            <span className="text-[10px] font-semibold tracking-tight truncate max-w-full">
              Login
            </span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 pt-16 md:pt-24 pb-8 md:pb-8">
        <div className="space-y-14 pb-10">
          {/* Section 1: Hero Grid */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left 7-Col Hero Card */}
              <div className="lg:col-span-7 rounded-3xl p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden border border-gold-bright/28 bg-gradient-to-br from-well via-surface-dim to-surface-container shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_40px_rgba(0,16,8,0.55)]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse 68% 62% at 78% 28%, color-mix(in srgb, var(--color-gold-bright) 16%, transparent) 0%, color-mix(in srgb, var(--color-primary) 7%, transparent) 42%, transparent 74%), radial-gradient(circle at 22% 85%, color-mix(in srgb, var(--color-surface-bright) 35%, transparent) 0%, transparent 60%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none keraton-pattern hero-pattern-overlay"
                />
                <HeroMihrabArt />

                <div className="space-y-5 relative z-10 my-auto py-1">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-card-blood/90 border border-gold-bright/40 text-gold-soft font-label-sm font-semibold uppercase tracking-widest backdrop-blur-sm">
                    <span className="material-symbols-outlined text-[16px]">
                      verified
                    </span>
                    Portal Resmi Silsilah &amp; Kekerabatan Bani Naufal
                  </div>

                  <h1 className="font-display-lg font-bold text-cream leading-[1.12] drop-shadow-[0_2px_10px_rgba(0,16,8,0.55)]">
                    Menjaga Sanad,{" "}
                    <span className="text-gold-bright">Menyambung Nasab,</span>{" "}
                    Memuliakan Adab
                  </h1>

                  <p className="font-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
                    Portal dokumentasi resmi garis keturunan{" "}
                    <strong className="text-on-surface">Bani Naufal</strong>.
                    Menghimpun rantai sanad keilmuan, panduan sapaan adat
                    (pancakaki), direktori silaturahmi jalur bani / cabang trah,
                    dan khazanah sejarah keluarga langsung dari pangkalan data
                    terpusat.
                  </p>

                  <div className="space-y-3 pt-3">
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveModal("login")}
                        className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-gold-bright text-well font-label-lg font-bold shadow-xl shadow-primary/20 hover:brightness-105 flex items-center gap-2"
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          login
                        </span>
                        Masuk / Login
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveModal("register")}
                        className="px-6 py-3 rounded-xl bg-well-elevated/90 hover:bg-surface-container-high border border-primary/45 text-on-surface font-label-lg font-semibold flex items-center gap-2 backdrop-blur-sm"
                      >
                        <span className="material-symbols-outlined text-[20px] text-gold-bright">
                          how_to_reg
                        </span>
                        Pendaftaran Mandiri
                      </button>
                    </div>
                    <p className="text-xs text-on-surface-variant/85 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[15px] text-gold-bright">
                        lock
                      </span>
                      <span>
                        Akses Bagan Silsilah &amp; Direktori Keluarga dibuka
                        setelah masuk menggunakan akun warga terverifikasi.
                      </span>
                    </p>
                  </div>
                </div>

                {/* Hadits Mutiara Strip */}
                <div className="mt-7 pt-4 border-t border-gold-bright/18 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-on-surface-variant/85 relative z-10 w-full max-w-full overflow-hidden">
                  <div className="flex items-start gap-2.5 flex-1 min-w-0 max-w-full">
                    <span className="w-2 h-2 rounded-full bg-gold-bright mt-1.5 shrink-0" />
                    <p className="font-serif italic text-gold-soft leading-relaxed transition-opacity duration-500 break-words whitespace-normal max-w-full">
                      “{currentHadits.text}”{" "}
                      <span className="not-italic font-sans font-semibold text-on-surface/90">
                        — {currentHadits.source}
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <span className="font-label-sm uppercase tracking-wider text-arsip-soft">
                      {currentHadits.topic}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextHadits}
                      title="Ganti Hadits Mutiara Berikutnya"
                      aria-label="Ganti Hadits Mutiara Berikutnya"
                      className="min-h-[44px] min-w-[44px] w-7 h-7 rounded-lg bg-well-elevated/90 hover:bg-surface-container-high border border-primary/35 text-gold-bright flex items-center justify-center transition-colors shrink-0"
                    >
                      <span className="material-symbols-outlined text-[15px]">
                        autorenew
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right 5-Col Elevated Khazanah Card */}
              <div className="lg:col-span-5 keraton-elevated-card rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden">
                <div className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-primary/10 blur-3xl" />

                <div className="flex flex-col gap-4 relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-well-elevated/68 border border-primary/28 text-gold-bright font-label-sm font-semibold">
                      <span
                        className="material-symbols-outlined text-[14px] text-gold-bright"
                        aria-hidden="true"
                      >
                        auto_stories
                      </span>
                      <span>Kajian Pilihan Mutiara Sanad</span>
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-label-sm text-on-surface-variant flex items-center gap-1">
                        <span
                          className="material-symbols-outlined text-[15px] text-gold-bright"
                          aria-hidden="true"
                        >
                          schedule
                        </span>
                        <span>Pustaka Digital</span>
                      </span>
                    </div>
                  </div>

                  <div className="relative h-44 sm:h-48 w-full rounded-2xl overflow-hidden border border-primary/35 shadow-inner bg-gradient-to-br from-well-elevated via-surface-container-lowest to-well flex items-center justify-center">
                    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                      <KhazanahBookArt />
                    </div>
                    <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-gold-bright/20" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-well-elevated/95 via-well-elevated/25 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="text-gold-bright font-label-sm font-medium bg-well-elevated/88 border border-primary/28 px-2.5 py-0.5 rounded backdrop-blur-sm truncate">
                        Kitab Sanad &amp; Pustaka Digital
                      </span>
                    </div>
                  </div>

                  <div>
                    <h2 className="font-serif font-headline-sm font-bold text-on-surface leading-snug">
                      Pustaka Khazanah &amp; Risalah Dzurriyah
                    </h2>
                    <p className="font-body-md text-on-surface-variant mt-2 line-clamp-2">
                      Kumpulan kajian, rekaman pengajian, dan manuskrip silsilah
                      keluarga besar Bani Naufal.
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-5 border-t border-primary/18 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 relative z-10">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-well-elevated/68 border border-primary/32 flex items-center justify-center shrink-0">
                      <span
                        className="material-symbols-outlined text-gold-bright text-[22px]"
                        aria-hidden="true"
                      >
                        person_apron
                      </span>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-title-md text-on-surface truncate">
                        Dewan Nasab Bani Naufal
                      </span>
                      <span className="font-body-sm text-gold-bright truncate">
                        Pustaka Resmi Keluarga Besar
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setActiveModal("drive")}
                        title="Pustaka Google Drive"
                        aria-label="Buka Pustaka Google Drive"
                        className="min-h-[44px] min-w-[44px] w-10 h-10 rounded-xl bg-surface-container hover:bg-surface-container-high border border-primary/40 text-gold-bright flex items-center justify-center transition-colors shrink-0"
                      >
                        <span
                          className="material-symbols-outlined text-[18px]"
                          aria-hidden="true"
                        >
                          cloud_queue
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveModal("music")}
                        title="Putar Musik & Daftar Putar"
                        aria-label="Buka Pemutar Musik"
                        className="min-h-[44px] min-w-[44px] w-10 h-10 rounded-xl bg-surface-container hover:bg-surface-container-high border border-primary/40 text-gold-bright flex items-center justify-center transition-colors shrink-0"
                      >
                        <span
                          className="material-symbols-outlined text-[18px]"
                          aria-hidden="true"
                        >
                          graphic_eq
                        </span>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveModal("khazanah")}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[44px] rounded-xl bg-primary hover:bg-accent-ui text-surface font-label-lg font-bold transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] flex-1 sm:flex-none shrink-0"
                    >
                      <span>Simak Risalah</span>
                      <span
                        className="material-symbols-outlined text-[16px]"
                        aria-hidden="true"
                      >
                        menu_book
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Galeri Foto Kegiatan & Arsip Keluarga */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="font-label-sm text-gold-soft uppercase tracking-widest font-semibold">
                  Dokumentasi &amp; Memori Kolektif
                </p>
                <h2 className="font-headline-lg font-bold text-on-surface mt-1">
                  Galeri Foto Kegiatan &amp; Arsip Keluarga
                </h2>
              </div>
            </div>

            <div className="keraton-glass-card rounded-3xl p-4 sm:p-6">
              <div className="relative rounded-2xl overflow-hidden border border-primary/35 bg-well-elevated h-[280px] sm:h-[400px] lg:h-[480px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={currentSlide.title}
                  src={currentSlide.src}
                  className="relative z-10 w-full h-full object-cover block transition-opacity duration-500"
                  style={{ objectPosition: `50% ${currentSlide.focalY}%` }}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 sm:h-44 z-20 bg-gradient-to-t from-well-elevated/95 via-well-elevated/55 to-transparent" />

                <div className="absolute top-4 left-4 z-30 flex items-center gap-2 flex-wrap">
                  <span className="px-3 py-1 rounded-lg bg-surface-container-lowest/85 border border-primary/45 text-gold-soft font-label-sm font-semibold backdrop-blur-sm">
                    Slide Pilihan Utama
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-surface-container/85 border border-outline-variant text-on-surface font-label-sm backdrop-blur-sm">
                    {slideIndex + 1} / {GALLERY_SLIDES.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Slide sebelumnya"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-30 min-h-[44px] min-w-[44px] w-10 h-10 rounded-xl bg-surface-container-lowest/80 hover:bg-primary text-on-surface hover:text-surface border border-primary/45 flex items-center justify-center transition-colors shadow-lg"
                >
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Slide berikutnya"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-30 min-h-[44px] min-w-[44px] w-10 h-10 rounded-xl bg-surface-container-lowest/80 hover:bg-primary text-on-surface hover:text-surface border border-primary/45 flex items-center justify-center transition-colors shadow-lg"
                >
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>

                <div className="absolute bottom-5 left-5 right-5 z-30 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-headline-md font-bold text-on-surface drop-shadow-sm">
                      {currentSlide.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-gold-soft shrink-0">
                    <span className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-surface-container-lowest/85 border border-primary/40 backdrop-blur-sm font-medium">
                      <span className="material-symbols-outlined text-[15px]">
                        location_on
                      </span>
                      {currentSlide.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: 4 Stat Cards */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {STAT_CARDS.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveModal("login")}
                  className="text-left keraton-glass-card hover:border-primary rounded-2xl p-5 group transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-11 h-11 rounded-xl bg-secondary-container border border-primary/35 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-[22px]">
                        {card.icon}
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-outline group-hover:text-primary text-[18px] transition-colors">
                      arrow_outward
                    </span>
                  </div>
                  <p className="font-serif text-3xl font-bold text-on-surface">
                    {card.value}
                  </p>
                  <p className="font-title-md font-semibold text-gold-soft mt-1">
                    {card.title}
                  </p>
                  <p className="font-label-sm text-on-surface-variant mt-1">
                    {card.subtitle}
                  </p>
                </button>
              ))}
            </div>
          </section>

          {/* Section 4: Milad Bulan Ini + Agenda Haul & Pertemuan Keluarga */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left: Milad Bulan Ini */}
              <div className="lg:col-span-6 keraton-glass-card rounded-3xl p-6 flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-primary/16">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-secondary-container border border-primary/35 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-gold-bright text-[20px]">
                        cake
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-headline-sm font-bold text-on-surface leading-tight">
                        Milad Bulan Ini
                      </h2>
                      <p className="font-label-sm text-gold-soft font-medium truncate">
                        {currentCalendar.fullMonthYear}
                      </p>
                    </div>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Pilih Kalender Milad"
                    className="flex items-center gap-1 p-1 keraton-inner-strip rounded-xl font-label-sm shrink-0"
                  >
                    {CALENDAR_SYSTEMS.map((sys) => {
                      const isSelected = calendarSystem === sys;
                      return (
                        <button
                          key={sys}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setCalendarSystem(sys)}
                          className={
                            isSelected
                              ? "px-3 py-1.5 rounded-lg font-label-sm font-bold transition-colors bg-primary text-surface shadow-sm"
                              : "px-3 py-1.5 rounded-lg font-label-sm font-bold transition-colors text-on-surface-variant hover:text-gold-bright"
                          }
                        >
                          {sys}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex-1 rounded-2xl keraton-inner-strip p-7 flex flex-col items-center justify-center text-center space-y-2">
                  <span className="material-symbols-outlined text-3xl text-primary">
                    cake
                  </span>
                  <p className="font-title-md text-on-surface font-semibold">
                    Belum Ada Milad di Bulan {currentCalendar.monthLabel}
                  </p>
                  <p className="font-body-sm text-on-surface-variant max-w-sm">
                    Belum terdapat catatan kelahiran anggota keluarga yang masih
                    hidup pada bulan {currentCalendar.monthLabel} (
                    {currentCalendar.system}).
                  </p>
                </div>
              </div>

              {/* Right: Agenda Haul & Pertemuan Keluarga */}
              <div className="lg:col-span-6 keraton-glass-card rounded-3xl p-6 flex flex-col gap-5">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-primary/16 min-h-[56px]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-secondary-container border border-primary/35 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-gold-bright text-[20px]">
                        calendar_month
                      </span>
                    </div>
                    <h2 className="font-headline-sm font-bold text-on-surface leading-tight truncate">
                      Agenda Haul &amp; Pertemuan Keluarga
                    </h2>
                  </div>
                </div>

                <div className="flex flex-col gap-3 flex-1">
                  <div className="flex-1 flex flex-col justify-between gap-3 p-4 rounded-2xl keraton-inner-strip hover:border-primary/34 text-on-surface transition-all">
                    <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-3">
                      <div className="flex flex-col min-w-0 flex-1">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded font-label-sm font-semibold self-start bg-[#8B261E] text-[#FFDAD5]">
                          <span>{UPCOMING_AGENDA.badge}</span>
                        </div>
                        <h3 className="font-title-lg text-on-surface font-semibold mt-1.5 leading-snug">
                          {UPCOMING_AGENDA.title}
                        </h3>
                      </div>
                      <div className="flex flex-col items-start sm:items-end shrink-0 sm:text-right">
                        <span className="font-title-md sm:font-title-lg text-gold-bright font-bold whitespace-nowrap tabular-nums">
                          {UPCOMING_AGENDA.dateLabel}
                        </span>
                        <span className="font-label-sm text-on-surface-variant whitespace-nowrap">
                          {UPCOMING_AGENDA.timeLabel}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-on-surface-variant font-body-sm">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="material-symbols-outlined text-[16px] text-primary shrink-0">
                          location_on
                        </span>
                        <span className="truncate">
                          {UPCOMING_AGENDA.location}
                        </span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-primary/12 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5">
                      <span className="font-body-sm text-gold-bright font-semibold">
                        {UPCOMING_AGENDA.attendeesCount} Kerabat Hadir
                      </span>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
                        <button
                          type="button"
                          onClick={() => setActiveModal("login")}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl font-label-sm font-bold transition-all w-full sm:w-auto bg-surface-container-high border border-primary/40 text-gold-bright hover:bg-surface-container-highest"
                        >
                          <span className="material-symbols-outlined text-[16px]">
                            lock
                          </span>
                          <span>Login untuk Konfirmasi</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveModal("agenda")}
                          className="inline-flex items-center justify-center gap-1 px-3 py-2 min-h-[44px] rounded-xl bg-well-elevated/68 hover:bg-primary/15 border border-primary/40 text-gold-bright font-label-sm font-semibold transition-colors w-full sm:w-auto"
                        >
                          <span>Rincian Agenda</span>
                          <span className="material-symbols-outlined text-[15px]">
                            arrow_forward
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5: Kompleks Pasarean Mbah Naufal */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="keraton-glass-card rounded-3xl p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-primary/35 shadow-xl relative overflow-hidden">
              <div className="flex items-start sm:items-center gap-4 sm:gap-5 min-w-0">
                <div className="w-14 h-14 rounded-2xl bg-primary text-surface flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]">
                  <span
                    className="material-symbols-outlined text-[30px]"
                    aria-hidden="true"
                  >
                    temple_buddhist
                  </span>
                </div>
                <div className="min-w-0 space-y-1">
                  <span className="font-label-sm text-gold-bright font-bold uppercase tracking-wider block">
                    {PASAREAN_CONFIG.eyebrow}
                  </span>
                  <h2 className="font-headline-sm font-bold text-on-surface leading-snug">
                    {PASAREAN_CONFIG.title}
                  </h2>
                  <p className="font-body-sm text-on-surface-variant max-w-2xl leading-relaxed">
                    {PASAREAN_CONFIG.description}
                  </p>
                </div>
              </div>

              <div className="shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full lg:w-auto">
                <a
                  href={PASAREAN_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Buka Kompleks Pasarean Mbah Naufal di Google Maps"
                  className="group relative block w-full sm:w-52 h-24 rounded-xl overflow-hidden border border-primary/45 bg-surface-container-lowest shadow-inner shrink-0"
                >
                  <PasareanMiniMapArt />
                  <div className="absolute inset-0 bg-gradient-to-t from-well-elevated/90 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-1.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 text-[10.5px]">
                    <span className="font-semibold text-on-surface truncate flex items-center gap-1">
                      <span className="material-symbols-outlined text-[13px] text-gold-bright">
                        location_on
                      </span>
                      {PASAREAN_CONFIG.location}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-surface-container/90 border border-primary/40 text-gold-bright font-bold text-[10px] shrink-0 group-hover:bg-primary group-hover:text-surface transition-colors">
                      Peta
                    </span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => setActiveModal("ziarah")}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-primary hover:bg-accent-ui text-surface font-title-md font-bold transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] cursor-pointer shrink-0"
                >
                  <span
                    className="material-symbols-outlined text-[19px]"
                    aria-hidden="true"
                  >
                    directions
                  </span>
                  <span>Panduan Rute Ziarah</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-lowest border-t border-primary/25 text-on-surface-variant mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28 md:pb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-outline-variant/60">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-header-ink border border-accent-ui/40 shadow-md shadow-accent-ui/20 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt="Pustaka Digital Silsilah Bani Naufal"
                    src={BRAND_ASSETS.logo}
                    draggable={false}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="font-serif text-xl font-bold text-on-surface">
                  Pustaka Digital Silsilah Bani Naufal
                </h3>
              </div>
              <p className="font-body-sm text-on-surface-variant leading-relaxed max-w-md">
                Wadah digital multi-generasi untuk mencatat silsilah, menjalin
                ukhuwah, dan mengabadikan rekam jejak nasab bagi anak cucu
                lintas masa.
              </p>
              <div>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-surface-container border border-primary/35 font-label-sm font-semibold text-gold-soft">
                  <span className="material-symbols-outlined text-[16px] text-arsip">
                    verified_user
                  </span>
                  Data Keluarga Terenkripsi &amp; Terlindungi
                </span>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="font-label-lg font-bold text-gold-soft uppercase tracking-wider">
                Pedoman Privasi &amp; Data
              </h4>
              <p className="font-body-sm text-on-surface-variant leading-relaxed">
                Informasi kontak, nomor WhatsApp, dan alamat pribadi hanya dapat
                diakses oleh anggota keluarga sah yang telah diverifikasi oleh
                Dewan Nasab.
              </p>
              <div className="space-y-2 pt-1 font-label-sm">
                <div className="flex items-center gap-2 text-primary-fixed">
                  <span className="material-symbols-outlined text-[16px] text-arsip">
                    lock_open
                  </span>
                  <span>Akses Terbuka: Nama &amp; Garis Nasab</span>
                </div>
                <div className="flex items-center gap-2 text-gold-soft">
                  <span className="material-symbols-outlined text-[16px] text-gold-bright">
                    lock
                  </span>
                  <span>Akses Terproteksi: No. WA &amp; Domisili</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="font-label-lg font-bold text-gold-soft uppercase tracking-wider">
                Bantuan &amp; Konsultasi
              </h4>
              <div className="rounded-2xl bg-surface-container/70 border border-outline-variant p-4 space-y-3.5 font-body-sm">
                <p className="text-on-surface-variant leading-relaxed">
                  Ingin memperbarui nama kerabat, meluruskan jalur silsilah,
                  atau pendaftaran akun baru?
                </p>
                <button
                  type="button"
                  onClick={() => setActiveModal("wa-admin")}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-surface-container-high to-surface-container-highest hover:from-primary hover:to-gold-bright border border-primary/45 text-gold-bright hover:text-surface font-label-lg font-bold flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    chat
                  </span>
                  WhatsApp Admin Silsilah
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 grid grid-cols-1 md:grid-cols-3 items-center gap-3 font-label-sm text-outline text-center">
            <p className="md:text-left">
              © 2026 Silsilah Keluarga Besar Bani Naufal. Hak Cipta Dilindungi.
            </p>
            <p className="md:text-center text-gold-bright font-semibold tracking-wide">
              This Web Created By Naufal
            </p>
            <p className="md:text-right text-gold-soft/90">
              “Nglumpukake Balung Pisah, Nyambung Sanad Lumantar Adab”
            </p>
          </div>
        </div>
      </footer>

      <PortalModals
        modal={activeModal}
        onClose={() => setActiveModal(null)}
        onSwitchModal={setActiveModal}
      />
    </div>
  );
}
