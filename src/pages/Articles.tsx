// 1. On importe les outils React dont on a besoin
import { useState, useEffect } from 'react';

// 2. On importe les icônes depuis lucide-react
import { Search, AlertTriangle, RefreshCw } from 'lucide-react';

// 3. On importe nos composants et types
import type { Article } from '../types/article';
import { Loader } from '../components/Loader';

export default function Articles() {

  // --- ÉTATS (STATE) ---
  // On crée des "boîtes" pour stocker nos informations qui vont changer au fil du temps :

  // Boîte pour stocker la liste des articles (au début, c'est un tableau vide [])
  const [articles, setArticles] = useState<Article[]>([]);

  // Boîte pour savoir si on est en train de charger (au début : true = oui)
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Boîte pour stocker un message d'erreur s'il y a un problème (au début : null = pas d'erreur)
  const [error, setError] = useState<string | null>(null);

  // Boîte pour la barre de recherche (au début : chaîne vide "")
  const [searchTerm, setSearchTerm] = useState<string>('');

  // --- FONCTION DE RÉCUPÉRATION DES DONNÉES ---
  const fetchArticles = async () => {
    // 1. On indique qu'on commence le chargement et qu'il n'y a pas encore d'erreur
    setIsLoading(true);
    setError(null);

    try {
      // 2. On fait la requête vers l'API publique JSONPlaceholder (limitée à 12 articles)
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=12');
      
      // Si le serveur répond avec un bug (ex: erreur 404 ou 500)
      if (!response.ok) {
        throw new Error(`Impossible de récupérer les articles (Code : ${response.status})`);
      }

      // 3. On transforme la réponse en JSON (lisible par JavaScript)
      const data: Article[] = await response.json();

      // 4. On enregistre les articles reçus dans notre état
      setArticles(data);
    } catch (err) {
      // S'il y a eu un problème (ex: pas d'Internet), on enregistre le message d'erreur
      setError(err instanceof Error ? err.message : 'Une erreur inconnue est survenue');
    } finally {
      // 5. Quoi qu'il arrive (succès ou erreur), le chargement est terminé
      setIsLoading(false);
    }
  };

  // --- EFFET SECONDAIRE ---
  // useEffect avec [] à la fin signifie : "Exécute fetchArticles ONCE (une seule fois) quand la page s'affiche"
  useEffect(() => {
    fetchArticles();
  }, []);

  // --- RECHERCHE ET FILTRAGE EN TEMPS RÉEL (BONUS) ---
  // On filtre le tableau 'articles' en ne gardant que ceux dont le titre ou le corps contient 'searchTerm'
  const filteredArticles = articles.filter((article) =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.body.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- CE QUI S'AFFICHE À L'ÉCRAN (JSX) ---
  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
          Articles & Actualités
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Données récupérées en direct depuis une API externe.
        </p>
      </div>

      {/* Champ de recherche */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Rechercher un article..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
      </div>

      {/* CAS 1 : Si c'est en cours de chargement */}
      {isLoading && <Loader />}

      {/* CAS 2 : S'il y a une erreur */}
      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/50 rounded-xl flex items-center justify-between text-red-700 dark:text-red-400">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </div>
          <button
            onClick={fetchArticles}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-red-100 dark:bg-red-900/50 hover:bg-red-200 dark:hover:bg-red-900 text-xs font-semibold rounded-lg transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Réessayer
          </button>
        </div>
      )}

      {/* CAS 3 : Si les données sont chargées et sans erreur */}
      {!isLoading && !error && (
        <>
          {filteredArticles.length === 0 ? (
            <p className="text-center py-8 text-slate-500 dark:text-slate-400">
              Aucun article ne correspond à votre recherche "{searchTerm}".
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* .map() parcourt chaque article et le transforme en carte HTML */}
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm hover:border-blue-500/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                      Article #{article.id}
                    </span>
                    <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mt-2 mb-3 capitalize line-clamp-2">
                      {article.title}
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed line-clamp-3">
                      {article.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};