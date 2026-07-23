export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-white mt-auto py-6">
      <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <p>© {currentYear} MySPAApp. Tous droits réservés.</p>
        <p className="font-medium text-indigo-600">Projet SPA React — Jour 3 </p>
      </div>
    </footer>
  )
}