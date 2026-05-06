import { Bird } from 'lucide-react';

export default function Navigation() {
  return (
    <nav className="w-full max-w-7xl mx-auto py-6 px-4 md:px-8 flex justify-between items-center">
      <div className="flex items-center gap-2 text-sage-600 font-bold text-xl md:text-2xl tracking-tight">
        <div className="p-2 bg-sage-100 rounded-full text-sage-600">
          <Bird size={24} />
        </div>
        birdwatcher.uk
      </div>
      <div>
        <a href="#report" className="px-5 py-2.5 rounded-full bg-sage-500 text-white hover:bg-sage-600 text-sm font-semibold shadow-sm transition">
          Report Sighting
        </a>
      </div>
    </nav>
  );
}
