import { Loader2 } from 'lucide-react';

export const Loader = () => {
  return (
    // "animate-spin" fait tourner l'icône automatiquement grâce à Tailwind CSS
    <div className="flex flex-col items-center justify-center py-12 gap-3">
      <Loader2 className="w-8 h-8 text-blue-600 dark:text-blue-400 animate-spin" />
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
        Chargement des données en cours...
      </p>
    </div>
  );
};