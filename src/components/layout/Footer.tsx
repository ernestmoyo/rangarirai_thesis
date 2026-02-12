import { FlaskConical, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Branding */}
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-lg mb-4">
              <FlaskConical className="w-5 h-5 text-accent-teal" />
              FBXO45 & ER&#945;
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed">
              An interactive science communication platform transforming doctoral
              research into accessible, visual storytelling.
            </p>
          </div>

          {/* Citation */}
          <div>
            <h3 className="text-white font-semibold mb-4">Citation</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Makuku, R. (2025).{" "}
              <em>
                Investigating the Regulatory Role of FBXO45 in Estrogen Receptor
                Alpha (ER&#945;) Protein Stability and Fulvestrant-Mediated
                Degradation in Breast Cancer.
              </em>{" "}
              Master&apos;s Thesis, Wright State University.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <div className="space-y-3 text-sm text-neutral-400">
              <p className="font-medium text-neutral-300">Dr. Rangarirai Makuku</p>
              <a
                href="mailto:rangarirai.makuku@gmail.com"
                className="flex items-center gap-2 hover:text-accent-teal transition-colors"
              >
                <Mail className="w-4 h-4" />
                rangarirai.makuku@gmail.com
              </a>
              <p className="mt-4 text-neutral-500 text-xs">
                Technical development by Ernest Moyo
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800 text-center text-xs text-neutral-500">
          &copy; {new Date().getFullYear()} Dr. Rangarirai Makuku. All rights reserved.
          Built as an interactive science communication experience.
        </div>
      </div>
    </footer>
  );
}
