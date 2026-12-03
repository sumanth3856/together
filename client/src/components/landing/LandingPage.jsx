import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useUIStore } from '../../store/useUIStore';
import { Skeleton } from '../common/Skeleton';
import { Spinner } from '../common/Spinner';

const ModalLoadingFallback = () => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/60">
    <Spinner size="text-3xl" label="Opening…" />
  </div>
);

const JoinRoomModal = dynamic(() => import('../room/JoinRoomModal').then((mod) => mod.JoinRoomModal), { ssr: false, loading: ModalLoadingFallback });
const CreateRoomModal = dynamic(() => import('../room/CreateRoomModal').then((mod) => mod.CreateRoomModal), { ssr: false, loading: ModalLoadingFallback });
const SignInModal = dynamic(() => import('../room/SignInModal').then((mod) => mod.SignInModal), { ssr: false, loading: ModalLoadingFallback });
const UserProfileModal = dynamic(() => import('../profile/UserProfileModal').then((mod) => mod.UserProfileModal), { ssr: false, loading: ModalLoadingFallback });

export function LandingPage({ initialRoomId, onCreateRoom, onJoinRoom, user }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [activeModal, setActiveModal] = useState(initialRoomId ? 'join' : null);
  const [atmosphereImageLoaded, setAtmosphereImageLoaded] = useState(false);

  useEffect(() => {
    let rafId = null;
    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        setScrolled(window.scrollY > 20);
        const sections = ['home', 'features', 'story'];
        let current = 'home';
        for (const section of sections) {
          const el = document.getElementById(section);
          if (el && el.getBoundingClientRect().top <= 250) current = section;
        }
        setActiveSection(current);
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const theme = useUIStore(state => state.theme);
  const toggleTheme = useUIStore(state => state.toggleTheme);

  return (
    <div className="bg-background text-on-background min-h-screen selection:bg-primary-container selection:text-on-primary font-sans relative overflow-x-hidden">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color] duration-150 ease-expo ${
          scrolled
            ? 'glass-card bg-surface-container-lowest border-b border-outline-variant'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <a href="/" aria-label="Being Us – home" className="flex items-center gap-2 min-w-0">
            <span className="material-symbols-outlined text-primary text-[20px] fill-1 shrink-0">play_circle</span>
            <span className="text-base font-semibold tracking-tight text-on-background truncate">Being Us</span>
          </a>

          {/* Primary navigation */}
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-6 text-sm font-medium">
              {[
                { id: 'home', label: 'Home' },
                { id: 'features', label: 'Features' },
                { id: 'story', label: 'Story' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    aria-current={activeSection === item.id ? 'true' : undefined}
                    className={`py-1 transition-colors duration-150 ${
                      activeSection === item.id
                        ? 'text-on-background'
                        : 'text-on-surface-muted hover:text-on-surface-variant'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 min-w-0">
            <button
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="w-8 h-8 rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-background flex items-center justify-center transition-colors duration-150 border border-outline-variant shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            {user ? (
              <button
                onClick={() => setActiveModal('profile')}
                aria-label={`Profile – ${user.user_metadata?.full_name || user.email || 'Signed in user'}`}
                className="btn btn-secondary h-9 px-3 text-sm"
              >
                <span className="material-symbols-outlined text-on-surface-variant text-[16px] shrink-0">person</span>
                <span className="hidden sm:inline max-w-[120px] truncate">
                  {(user.user_metadata?.full_name || user.email || 'Profile').split(' ')[0]}
                </span>
              </button>
            ) : (
              <button
                onClick={() => setActiveModal('signin')}
                className="hidden sm:inline-flex btn btn-ghost h-9 px-3 text-sm"
              >
                Sign in
              </button>
            )}

            <button
              onClick={() => setActiveModal('create')}
              className="btn btn-primary h-9 px-3.5 text-sm"
            >
              <span className="material-symbols-outlined text-[16px]">add</span>
              Create room
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="pt-28 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left column: Headline & Actions */}
            <div className="lg:col-span-5 text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.06] tracking-[-0.025em] text-on-background text-balance mb-5">
                Watch YouTube in sync with the people you care about
              </h1>
              <p className="text-on-surface-variant text-base sm:text-lg leading-relaxed max-w-[36rem] mb-8">
                Create a private screening room in seconds. One host controls playback while everyone shares a queue and chats on the same timeline.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <button
                  onClick={() => setActiveModal('create')}
                  title="Start watching immediately by creating a private room"
                  aria-label="Start watching now"
                  className="btn btn-primary h-11 px-5 text-sm sm:text-base w-full sm:w-auto"
                >
                  <span className="material-symbols-outlined text-[18px]">add</span>
                  Start Watching Now
                </button>
                <button
                  onClick={() => setActiveModal('join')}
                  title="Enter an existing 6-character room code to join friends"
                  aria-label="Join a room"
                  className="btn btn-secondary h-11 px-5 text-sm sm:text-base w-full sm:w-auto"
                >
                  <span className="material-symbols-outlined text-[18px] text-on-surface-variant">meeting_room</span>
                  Join a Room
                </button>
              </div>
            </div>

            {/* Right column: Coded Screening Room Preview */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-surface-container border border-outline-variant shadow-cinema overflow-hidden">
                {/* Preview Top Bar */}
                <div className="px-4 py-3 border-b border-outline-variant bg-surface-container-lowest flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium text-on-surface truncate">Friday Documentary Night</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-xs tabular-nums text-on-surface-muted">Room K8M4P2</span>
                    <span className="font-mono text-xs tabular-nums text-on-surface-secondary">3 watching</span>
                  </div>
                </div>

                {/* Preview Body: Video Stage + Compact Chat */}
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  {/* Video Stage */}
                  <div className="sm:col-span-7 p-4 border-b sm:border-b-0 sm:border-r border-outline-variant flex flex-col gap-3">
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-surface-container-lowest border border-outline-variant">
                      {!atmosphereImageLoaded && <Skeleton className="absolute inset-0 rounded-none" />}
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH6HnBZizM9HEgoeWIjML9WC0CAZz_kb8C7SbHn8Z_GKNeUWGwqQ0glUOMDEmM4iX-5QhRKvVh8X8Ysep6lkQSu2eez70zizTKavtUQDmUACXXyNlGm-gBsIUjHzXAn_XeSjxsuwPtHvA6XgnVhztRqDe3Wt5_OdkMCImIA_Axie4XHXmatqAscQgZk7iuonQ4bm3LTUGuFcm82sF0hLvGAV3z5WGhEzUHJY-ZfWvEfTOYeI4AL_3R"
                        alt="Friends watching a synchronized video together in a screening room"
                        loading="eager"
                        onLoad={() => setAtmosphereImageLoaded(true)}
                        className={`h-full w-full object-cover transition-opacity duration-300 ${atmosphereImageLoaded ? 'opacity-100' : 'opacity-0'}`}
                      />
                    </div>

                    {/* Scrubber */}
                    <div className="flex flex-col gap-2">
                      <div className="h-1.5 w-full rounded-full bg-surface-container-highest overflow-hidden">
                        <div className="h-full w-[64%] bg-primary rounded-full" />
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 text-on-surface-variant">
                          <span className="material-symbols-outlined text-[16px] text-on-background">pause</span>
                          <span>Host synced</span>
                        </div>
                        <span className="font-mono tabular-nums text-on-surface-muted">01:24:05 / 02:10:00</span>
                      </div>
                    </div>
                  </div>

                  {/* Preview Chat */}
                  <div className="sm:col-span-5 p-4 flex flex-col justify-between gap-4 bg-surface-container-low">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-on-surface-variant">Room chat</span>
                        <span className="font-mono text-xs tabular-nums text-on-surface-muted">Live</span>
                      </div>
                      <div className="space-y-2.5 text-xs">
                        <div className="p-2.5 rounded-lg bg-surface-container border border-outline-variant">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-on-background">Jonas</span>
                            <span className="font-mono tabular-nums text-[11px] text-on-surface-muted">1:23:48</span>
                          </div>
                          <p className="text-on-surface-variant leading-relaxed">The score in this scene is unreal</p>
                        </div>
                        <div className="p-2.5 rounded-lg bg-surface-container-high border border-outline-variant">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-on-background">Maya</span>
                            <span className="font-mono tabular-nums text-[11px] text-on-surface-muted">1:24:05</span>
                          </div>
                          <p className="text-on-surface leading-relaxed">Hold on, rewinding 10 seconds to catch that line again</p>
                        </div>
                      </div>
                    </div>
                    <div className="px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant text-xs text-on-surface-muted">
                      Send a message
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-16 sm:py-24 border-t border-outline-variant bg-surface-container-lowest">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-on-background mb-3">
                Designed for closeness
              </h2>
              <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
                Every control stays out of the way of the video so watching from two cities feels like sharing one screen.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[
                {
                  icon: 'bolt',
                  title: 'Frame-accurate sync',
                  desc: 'Play, pause, and seek events broadcast over WebSockets so everyone lands on the exact same second.',
                },
                {
                  icon: 'chat_bubble',
                  title: 'Timeline-pinned chat',
                  desc: 'Messages and quick reactions sit beside the player without covering the frame.',
                },
                {
                  icon: 'chair',
                  title: 'Theater moods',
                  desc: 'Switch between Starlit, Cinema, and Cosy room palettes to match what you are watching.',
                },
              ].map((f, i) => (
                <div
                  key={i}
                  className={`p-6 rounded-xl bg-surface-container border border-outline-variant flex flex-col gap-3${
                    i === 2 ? ' sm:col-span-2 md:col-span-1' : ''
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px] text-on-surface-variant">{f.icon}</span>
                  <h3 className="text-base font-medium text-on-background">{f.title}</h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story */}
        <section id="story" className="py-16 sm:py-24 border-t border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
            <div className="md:col-span-6 space-y-4 text-left">
              <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-on-background">
                Shared experiences, without the countdown
              </h2>
              <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
                Whether it is a season finale, a concert recording, or a late-night rabbit hole, Being Us keeps playback locked and the queue moving.
              </p>
              <ul className="space-y-3 pt-2">
                {[
                  'Host controls who pauses and seeks',
                  'Shared YouTube search and queue for continuous watching',
                  'Works in any desktop or mobile browser with no install',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-on-surface text-sm">
                    <span className="material-symbols-outlined text-[16px] text-on-surface-muted shrink-0">check_circle</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-6">
              <div className="bg-surface-container p-6 rounded-xl border border-outline-variant flex flex-col gap-4">
                <div className="flex items-center justify-between pb-3 border-b border-outline-variant">
                  <span className="text-xs font-medium text-on-surface-variant">Up next in queue</span>
                  <span className="font-mono text-xs tabular-nums text-on-surface-muted">2 videos</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4 p-3 rounded-lg bg-surface-container-low border border-outline-variant">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-on-background truncate">Koyaanisqatsi — Main Theme (Live)</p>
                      <p className="text-xs text-on-surface-muted">Added by Jonas</p>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-on-surface-muted shrink-0">08:14</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 p-3 rounded-lg bg-surface-container-low border border-outline-variant">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-on-background truncate">How Cinematographers Light Night Scenes</p>
                      <p className="text-xs text-on-surface-muted">Added by Maya</p>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-on-surface-muted shrink-0">14:32</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 sm:py-24 bg-surface-container-lowest border-t border-outline-variant">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-on-background mb-3">
              Ready to hit play
            </h2>
            <p className="text-on-surface-variant mb-8 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
              Create a room in seconds and invite friends with a 6-character code.
            </p>
            <button
              onClick={() => setActiveModal('create')}
              title="Create a new private watch party room"
              aria-label="Create your room"
              className="btn btn-primary h-11 px-6 text-sm sm:text-base inline-flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">movie</span>
              Create Your Room
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-background py-8 border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[18px] fill-1">play_circle</span>
            <span className="text-sm font-semibold text-on-background">Being Us</span>
          </div>
          <p className="text-on-surface-muted text-xs">© 2026 Being Us. All rights reserved.</p>
          <div className="flex gap-6">
            {[
              { label: 'Privacy', href: '/privacy' },
              { label: 'Terms', href: '/terms' },
              { label: 'Help', href: '/help' },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-on-surface-muted hover:text-on-background transition-colors duration-150 text-xs"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {activeModal === 'join' && (
        <JoinRoomModal isOpen onClose={() => setActiveModal(null)} onJoinRoom={onJoinRoom} initialRoomId={initialRoomId} user={user} />
      )}
      {activeModal === 'create' && (
        <CreateRoomModal isOpen onClose={() => setActiveModal(null)} onCreateRoom={onCreateRoom} user={user} />
      )}
      {activeModal === 'profile' && (
        <UserProfileModal isOpen onClose={() => setActiveModal(null)} user={user} />
      )}
      {activeModal === 'signin' && (
        <SignInModal isOpen onClose={() => setActiveModal(null)} />
      )}
    </div>
  );
}
