import { useAppContext } from '../AppProvider';

export function Footer() {
  const { t, darkMode } = useAppContext();
  return (
    <footer className={`px-6 pb-10 transition-colors duration-500 ${darkMode ? 'bg-black' : 'bg-[#fafcff]'}`}>
      <div className="max-w-5xl mx-auto">
        {/* Horizontal Rule */}
        <div className={`h-px w-full mb-8 transition-colors duration-500 ${darkMode ? 'bg-white/10' : 'bg-indigo-100'}`} />

        {/* Footer Content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p
            className={`text-xs transition-colors duration-300 ${darkMode ? 'text-white/40' : 'text-gray-500'}`}
            style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300 }}
          >
            &copy; {new Date().getFullYear()} tasmi. {t('footer.rights')}
          </p>

          {/* Links */}
          <div className="flex items-center gap-6">
            {['privacy', 'terms', 'contact'].map((linkKey) => (
              <a
                key={linkKey}
                href="#"
                className={`text-xs transition-colors duration-200 ${darkMode ? 'text-white/40 hover:text-white/70' : 'text-gray-500 hover:text-gray-900'}`}
                style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300 }}
              >
                {t(`footer.${linkKey}`)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
