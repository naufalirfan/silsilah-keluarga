"use client";

import { useEffect } from "react";
import { PASAREAN_CONFIG, PUBLIC_ADMINS, UPCOMING_AGENDA } from "./data";

export type ActiveModal =
  | null
  | "login"
  | "register"
  | "ziarah"
  | "agenda"
  | "khazanah"
  | "music"
  | "drive"
  | "wa-admin";

interface PortalModalProps {
  modal: ActiveModal;
  onClose: () => void;
  onSwitchModal: (next: ActiveModal) => void;
}

export function PortalModals({
  modal,
  onClose,
  onSwitchModal,
}: PortalModalProps) {
  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modal, onClose]);

  if (!modal) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6 bg-well-elevated/82 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl keraton-modal-card rounded-3xl p-6 sm:p-7 space-y-5 border border-primary/45 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {modal === "ziarah" && (
          <>
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-primary text-surface flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    temple_buddhist
                  </span>
                </div>
                <div>
                  <span className="font-label-sm text-gold-soft uppercase tracking-wider font-bold">
                    {PASAREAN_CONFIG.eyebrow}
                  </span>
                  <h3 className="font-headline-sm font-bold text-on-surface">
                    {PASAREAN_CONFIG.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {PASAREAN_CONFIG.location}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup Panduan Ziarah"
                className="min-h-[44px] min-w-[44px] w-9 h-9 rounded-xl bg-surface-container border border-outline-variant text-on-surface hover:border-gold-bright flex items-center justify-center shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <div className="space-y-3 text-sm text-on-surface-variant">
              <div className="p-4 rounded-2xl keraton-inner-strip space-y-1.5">
                <p className="font-title-md font-bold text-gold-bright flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">
                    alt_route
                  </span>
                  Panduan Akses &amp; Navigasi Lokasi
                </p>
                <ul className="space-y-1 text-xs leading-relaxed list-disc pl-4">
                  <li>
                    <strong className="text-on-surface">Alamat Maqbarah:</strong>{" "}
                    {PASAREAN_CONFIG.location}
                  </li>
                  <li>
                    <strong className="text-on-surface">
                      Petunjuk Arah Langsung:
                    </strong>{" "}
                    Tekan tombol <em>“Buka Rute di Google Maps”</em> di bawah
                    untuk memulai navigasi belokan demi belokan dari titik lokasi
                    Anda.
                  </li>
                </ul>
              </div>
              <div className="p-4 rounded-2xl keraton-inner-strip space-y-1.5">
                <p className="font-title-md font-bold text-gold-bright flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">
                    volunteer_activism
                  </span>
                  Waktu Kunjungan &amp; Adab Berziarah
                </p>
                <ul className="space-y-1 text-xs leading-relaxed list-disc pl-4">
                  <li>
                    <strong className="text-on-surface">
                      Waktu Ziarah Fleksibel:
                    </strong>{" "}
                    Keluarga besar dan kerabat Bani Naufal dapat berziarah dan
                    memanjatkan doa sewaktu-waktu sesuai keluangan masing-masing.
                  </li>
                  <li>
                    <strong className="text-on-surface">Adab Kompleks:</strong>{" "}
                    Berbusana sopan, menjaga ketenangan serta kebersihan area
                    maqbarah, dan berkoordinasi dengan kerabat atau pengurus
                    setempat bila berkunjung bersama rombongan.
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-surface-container border border-outline-variant text-on-surface font-label-lg font-semibold hover:border-gold-bright"
              >
                Tutup
              </button>
              <a
                href={PASAREAN_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-accent-ui text-surface font-label-lg font-bold transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  directions
                </span>
                Buka Rute di Google Maps
              </a>
            </div>
          </>
        )}

        {modal === "agenda" && (
          <>
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-primary/20">
              <div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded font-label-sm font-semibold bg-[#8B261E] text-[#FFDAD5]">
                  {UPCOMING_AGENDA.badge}
                </span>
                <h3 className="font-headline-sm font-bold text-on-surface mt-2">
                  {UPCOMING_AGENDA.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup Rincian Agenda"
                className="min-h-[44px] min-w-[44px] w-9 h-9 rounded-xl bg-surface-container border border-outline-variant text-on-surface hover:border-gold-bright flex items-center justify-center shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <div className="space-y-3 text-sm text-on-surface-variant">
              <div className="p-4 rounded-2xl keraton-inner-strip space-y-2">
                <div className="flex items-center gap-2 text-gold-bright font-semibold">
                  <span className="material-symbols-outlined text-[18px]">
                    calendar_month
                  </span>
                  <span>
                    {UPCOMING_AGENDA.dateLabel} • {UPCOMING_AGENDA.timeLabel}
                  </span>
                </div>
                <div className="flex items-start gap-2 text-xs">
                  <span className="material-symbols-outlined text-[16px] text-primary shrink-0 mt-0.5">
                    location_on
                  </span>
                  <span>{UPCOMING_AGENDA.location}</span>
                </div>
                <p className="text-xs leading-relaxed pt-1">
                  {UPCOMING_AGENDA.description}
                </p>
              </div>
              <p className="text-xs text-gold-soft">
                Saat ini tercatat {UPCOMING_AGENDA.attendeesCount} kerabat hadir.
                Silakan masuk menggunakan akun warga terverifikasi untuk
                mengonfirmasi kehadiran.
              </p>
            </div>
            <div className="flex flex-wrap justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-surface-container border border-outline-variant text-on-surface font-label-lg font-semibold"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => onSwitchModal("login")}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary hover:bg-accent-ui text-surface font-label-lg font-bold"
              >
                <span className="material-symbols-outlined text-[18px]">login</span>
                Login untuk Konfirmasi
              </button>
            </div>
          </>
        )}

        {(modal === "login" || modal === "register") && (
          <>
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-primary text-surface flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    {modal === "login" ? "login" : "how_to_reg"}
                  </span>
                </div>
                <div>
                  <span className="font-label-sm text-gold-soft uppercase tracking-wider font-bold">
                    Portal Warga Bani Naufal
                  </span>
                  <h3 className="font-headline-sm font-bold text-on-surface">
                    {modal === "login"
                      ? "Masuk Akun Keluarga"
                      : "Pendaftaran Mandiri Warga"}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup Dialog Akun"
                className="min-h-[44px] min-w-[44px] w-9 h-9 rounded-xl bg-surface-container border border-outline-variant text-on-surface hover:border-gold-bright flex items-center justify-center shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <div className="p-4 rounded-2xl keraton-inner-strip space-y-2 text-xs text-on-surface-variant leading-relaxed">
              <p>
                {modal === "login"
                  ? "Akses Bagan Silsilah interaktif, direktori nomor WhatsApp, dan konfirmasi kehadiran agenda dibuka bagi anggota keluarga Bani Naufal yang telah terverifikasi oleh Dewan Nasab."
                  : "Pendaftaran mandiri menghubungkan akun Anda dengan data anggota di pangkalan data keluarga besar Bani Naufal setelah verifikasi oleh Dewan Nasab."}
              </p>
            </div>
            <div className="flex flex-wrap justify-between items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  onSwitchModal(modal === "login" ? "register" : "login")
                }
                className="text-xs font-semibold text-gold-soft hover:text-gold-bright underline underline-offset-4"
              >
                {modal === "login"
                  ? "Belum punya akun? Pendaftaran Mandiri"
                  : "Sudah punya akun? Masuk / Login"}
              </button>
              <button
                type="button"
                onClick={() => onSwitchModal("wa-admin")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-gold-bright text-well font-label-lg font-bold hover:brightness-105"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                Hubungi Dewan Nasab
              </button>
            </div>
          </>
        )}

        {(modal === "khazanah" || modal === "music" || modal === "drive") && (
          <>
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-secondary-container border border-primary/40 text-gold-bright flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    {modal === "music"
                      ? "graphic_eq"
                      : modal === "drive"
                        ? "cloud_queue"
                        : "menu_book"}
                  </span>
                </div>
                <div>
                  <span className="font-label-sm text-gold-soft uppercase tracking-wider font-bold">
                    Pustaka Digital Bani Naufal
                  </span>
                  <h3 className="font-headline-sm font-bold text-on-surface">
                    {modal === "music"
                      ? "Pemutar Audio & Sholawat"
                      : modal === "drive"
                        ? "Pustaka Google Drive"
                        : "Pustaka Khazanah & Risalah Dzurriyah"}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup Pustaka"
                className="min-h-[44px] min-w-[44px] w-9 h-9 rounded-xl bg-surface-container border border-outline-variant text-on-surface hover:border-gold-bright flex items-center justify-center shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <div className="p-4 rounded-2xl keraton-inner-strip text-xs text-on-surface-variant leading-relaxed space-y-2">
              <p>
                Kumpulan kajian, rekaman pengajian, dan manuskrip silsilah
                keluarga besar Bani Naufal dikelola secara terpusat oleh Dewan
                Nasab Bani Naufal.
              </p>
              <p className="text-gold-soft">
                Silakan masuk sebagai warga terverifikasi atau hubungi Admin
                Silsilah untuk mengakses dokumen risalah dan arsip lengkap.
              </p>
            </div>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-surface-container border border-outline-variant text-on-surface font-label-lg font-semibold"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => onSwitchModal("login")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-accent-ui text-surface font-label-lg font-bold"
              >
                <span className="material-symbols-outlined text-[18px]">login</span>
                Masuk Warga
              </button>
            </div>
          </>
        )}

        {modal === "wa-admin" && (
          <>
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-primary text-surface flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">chat</span>
                </div>
                <div>
                  <span className="font-label-sm text-gold-soft uppercase tracking-wider font-bold">
                    Bantuan &amp; Konsultasi
                  </span>
                  <h3 className="font-headline-sm font-bold text-on-surface">
                    Admin Silsilah Bani Naufal
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup Daftar Admin"
                className="min-h-[44px] min-w-[44px] w-9 h-9 rounded-xl bg-surface-container border border-outline-variant text-on-surface hover:border-gold-bright flex items-center justify-center shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <div className="space-y-2.5">
              {PUBLIC_ADMINS.map((admin) => (
                <div
                  key={admin.name}
                  className="p-3.5 rounded-2xl keraton-inner-strip flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-title-md font-semibold text-on-surface">
                      {admin.name}
                    </p>
                    <p className="font-label-sm text-gold-soft">{admin.role}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-surface-container border border-primary/35 text-[11px] font-semibold text-arsip">
                    Terverifikasi
                  </span>
                </div>
              ))}
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Nomor WhatsApp admin diproteksi untuk menjaga privasi keluarga
                besar Bani Naufal. Silakan hubungi pengurus trah setempat untuk
                pembaruan data nasab.
              </p>
            </div>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-primary hover:bg-accent-ui text-surface font-label-lg font-bold"
              >
                Tutup
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
