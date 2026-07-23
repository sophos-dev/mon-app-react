// Ce fichier définit la structure exacte d'un article envoyé par l'API
export interface Article {
  id: number;       // Un identifiant unique (ex: 1, 2, 3...)
  title: string;    // Le titre de l'article (du texte)
  body: string;     // Le contenu de l'article (du texte)
  userId: number;   // L'identifiant de l'auteur
}