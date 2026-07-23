import React, { useState } from 'react';
import { InputField } from '../components/InputField';
import { Send, Loader2, CheckCircle2 } from 'lucide-react';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  // États pour chaque champ contrôlé (useState)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // États pour la validation et le suivi de soumission
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Fonction de validation globale
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Validation Nom
    if (!name.trim()) {
      newErrors.name = 'Le nom est requis.';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Le nom doit contenir au moins 2 caractères.';
    }

    // Validation Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = "L'adresse email est requise.";
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Veuillez entrer une adresse email valide.';
    }

    // Validation Message
    if (!message.trim()) {
      newErrors.message = 'Le message ne peut pas être vide.';
    } else if (message.trim().length < 10) {
      newErrors.message = 'Le message doit faire au moins 10 caractères.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(false);

    if (!validateForm()) return;

    // Simulation de l'envoi vers une API (+5 Kikos Bonus)
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Réinitialisation des champs après succès
      setName('');
      setEmail('');
      setMessage('');
      setErrors({});
    }, 2000);
  };

  return (
    <div className="max-w-xl mx-auto py-12 px-4">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Contactez-moi</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Une question ou un projet en tête ? Envoyez-moi un message !
        </p>
      </div>

      {isSuccess && (
        <div className="mb-6 p-4 rounded-xl bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-green-600 dark:text-green-400" />
          <span>Votre message a été envoyé avec succès ! Merci.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <InputField
          label="Nom complet"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
          placeholder="Sophos FOLIKPO"
        />

        <InputField
          label="Adresse Email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          placeholder="exemple@gmail.com"
        />

        <InputField
          label="Message"
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          error={errors.message}
          placeholder="Bonjour, j'aimerais échanger sur..."
          isTextArea
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 w-full py-3 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium transition-colors flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Envoi en cours...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Envoyer le message</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}