import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowDownUp, Sun, Moon, Menu, X, LogOut, History, User } from 'lucide-react';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';

const links = [
  ['/how-it-works', 'How it works'],
  ['/security', 'Security'],
  ['/faq', 'FAQ'],
  ['/support', 'Support'],
] as const;

export function Navbar() {
  const { theme, toggleTheme } = useThemeStore();
  const { user, signOut } = useAuthStore();
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointer = (e: MouseEvent) => {
      if (!accountRef.current?.contains(e.target as Node)) setAccountOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setAccountOpen(false); setOpen(false); }
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 glass-nav">
      <div className="site-width h-[72px] px-4 sm:px-8 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label="WindowsDrop home">
          <span className="transfer-mark"><ArrowDownUp size={21} strokeWidth={2.4} /></span>
          <span className="text-xl font-bold tracking-[-.055em]">WindowsDrop</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {links.map(([to, label]) => <NavLink key={to} to={to} className="nav-link">{label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" className="icon-action" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
            {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
          </button>
          {user ? (
            <div ref={accountRef} className="relative">
              <button type="button" className="transfer-mark rounded-full font-semibold" aria-label="Account menu" aria-expanded={accountOpen} onClick={() => setAccountOpen(!accountOpen)}>
                {user.photoURL ? <img src={user.photoURL} alt="" className="w-full h-full rounded-full object-cover" /> : (user.displayName?.[0] || user.email?.[0] || 'U').toUpperCase()}
              </button>
              {accountOpen && <div className="absolute right-0 top-12 w-56 glass-card rounded-2xl p-2">
                <p className="px-3 py-2 text-sm font-semibold truncate">{user.displayName || user.email || 'Account'}</p>
                <Link to="/profile" onClick={() => setAccountOpen(false)} className="nav-link flex items-center gap-2"><User size={16} /> Profile</Link>
                <Link to="/history" onClick={() => setAccountOpen(false)} className="nav-link flex items-center gap-2"><History size={16} /> History</Link>
                <button type="button" className="nav-link flex items-center gap-2 w-full" onClick={() => { setAccountOpen(false); void signOut(); }}><LogOut size={16} /> Sign out</button>
              </div>}
            </div>
          ) : <>
            <Link to="/auth?mode=signin" className="nav-link hidden sm:block">Sign in</Link>
            <Link to="/auth?mode=signup" className="primary-link hidden sm:block">Get started</Link>
          </>}
          <button type="button" className="icon-action lg:hidden" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {open && <nav className="lg:hidden px-4 pb-4 space-y-1" aria-label="Mobile navigation">
        {links.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)} className="nav-link block">{label}</NavLink>)}
        {!user && <><Link to="/auth?mode=signin" onClick={() => setOpen(false)} className="nav-link block">Sign in</Link><Link to="/auth?mode=signup" onClick={() => setOpen(false)} className="nav-link block">Create account</Link></>}
      </nav>}
    </header>
  );
}
