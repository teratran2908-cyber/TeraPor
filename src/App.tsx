import React, { useCallback, useEffect, useState } from 'react';
import { getAlbumById, MODEL_PROFILE } from './data/portfolioData';
import { ambientAudio } from './utils/audio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { CollectionShowcase } from './components/CollectionShowcase';
import { AboutProfileSection } from './components/AboutProfileSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { AlbumDetailModal } from './components/AlbumDetailModal';
import { CompCardModal } from './components/CompCardModal';

function getAlbumIdFromHash(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith('#album/')) {
    const id = hash.slice('#album/'.length).trim();
    return getAlbumById(id) ? id : null;
  }
  return null;
}

export default function App() {
  const [activeAlbumId, setActiveAlbumId] = useState<string | null>(() =>
    getAlbumIdFromHash()
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [compCardOpen, setCompCardOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Track scroll progress for fine top-bar hairline
  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  // Sync hash changes for GitHub Pages-compatible album deep links
  useEffect(() => {
    const onHashChange = () => {
      setActiveAlbumId(getAlbumIdFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openAlbum = useCallback((albumId: string) => {
    if (!getAlbumById(albumId)) return;
    setActiveAlbumId(albumId);
    window.history.replaceState(null, '', `#album/${albumId}`);
  }, []);

  const closeAlbum = useCallback(() => {
    setActiveAlbumId(null);
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }, []);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      if (activeAlbumId) {
        setActiveAlbumId(null);
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        window.setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      } else {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [activeAlbumId]
  );

  const handleToggleAudio = useCallback(async () => {
    const playing = await ambientAudio.toggle();
    setIsPlaying(playing);
    notify(
      playing
        ? `Đang phát: ${MODEL_PROFILE.audio.trackTitle}`
        : 'Đã tắt nhạc nền.'
    );
  }, [notify]);

  const activeAlbum = activeAlbumId ? getAlbumById(activeAlbumId) : undefined;

  return (
    <div className="min-h-screen w-full bg-[#0F0D0C] text-[#F4EFE6]">
      <Navbar
        isPlaying={isPlaying}
        onToggleAudio={handleToggleAudio}
        onNavigate={handleNavigate}
        scrollProgress={scrollProgress}
      />

      <main>
        <HeroSection
          onOpenAlbum={openAlbum}
          onExplore={() => handleNavigate('portfolio')}
        />
        <SelectedWorksSection onOpenAlbum={openAlbum} />
        <CollectionShowcase onOpenAlbum={openAlbum} />
        <AboutProfileSection onOpenCompCard={() => setCompCardOpen(true)} />
        <BookingSection
          onNotify={notify}
          onOpenCompCard={() => setCompCardOpen(true)}
        />
      </main>

      <Footer onNavigate={handleNavigate} />

      {activeAlbum && (
        <AlbumDetailModal
          album={activeAlbum}
          onClose={closeAlbum}
          onSelectAlbum={openAlbum}
        />
      )}

      {compCardOpen && (
        <CompCardModal onClose={() => setCompCardOpen(false)} onNotify={notify} />
      )}

      {/* Subtle Editorial Toast */}
      <div
        className={`no-print fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] transition-all duration-300 pointer-events-none ${
          toast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        }`}
        role="status"
        aria-live="polite"
      >
        {toast && (
          <div className="bg-[#151210]/95 backdrop-blur-md border border-[#C8B598]/45 px-5 py-2.5 text-[11px] tracking-[0.14em] uppercase text-[#F4EFE6] shadow-2xl whitespace-nowrap">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
