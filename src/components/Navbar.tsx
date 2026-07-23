import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
// 1. On a ajouté 'Newspaper' ici dans les imports
import { Home, User, Mail, Sparkles, FolderGit2, Sun, Moon, Newspaper } from 'lucide-react';

export const Navbar = () => {
  const location = useLocation();

  // Initialisation de l'état avec la valeur stockée ou la préférence du système
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Effet pour appliquer/retirer la classe 'dark' sur le document HTML
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const isActive = (path: string) => {
    if (path === '/projects') {
      return location.pathname.startsWith('/projects');
    }
    return location.pathname === path;
  };

  // 2. On a ajouté l'onglet Articles dans ce tableau
  const navLinks = [
    { path: '/', label: 'Accueil', icon: Home },
    { path: '/projects', label: 'Projets', icon: FolderGit2 },
    { path: '/articles', label: 'Articles', icon: Newspaper },
    { path: '/about', label: 'À Propos', icon: User },
    { path: '/contact', label: 'Contact', icon: Mail },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
          <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <span>MyReactApp</span>
        </Link>
        
        <div className="flex items-center gap-2 sm:gap-4">
          <nav className="flex gap-1 sm:gap-2">
            {navLinks.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(path)
                    ? 'bg-blue-50 dark:bg-blue-600/20 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </Link>
            ))}
          </nav>

          {/* Bouton de bascule Dark / Light */}
          <button
            onClick={toggleTheme}
            aria-label="Changer de thème"
            className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
          </button>
        </div>
      </div>
    </header>
  );
};