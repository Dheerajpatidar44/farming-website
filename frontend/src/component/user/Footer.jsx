import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  const handleLinkClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2b5d39] text-white pt-16 pb-8 px-6 md:px-16 relative z-10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Company Info */}
        <div className="space-y-4">
          <div className="mb-4">
            <img
              src="/images/hygenix-logo.png"
              alt="Hygenix CropCare Logo"
              className="h-20 w-auto object-contain mb-2 brightness-0 invert"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/hygenix-logo.png';
              }}
            />
          </div>
          <p className="text-green-50/80 text-sm leading-relaxed max-w-xs">
            {t("footer.description")}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-bold mb-6 border-b border-white/20 pb-2 inline-block">{t("footer.quickLinks")}</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/about" onClick={handleLinkClick} className="hover:text-green-300 transition-colors flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-400"></span> {t("footer.aboutUs")}</Link></li>
            <li><Link to="/services" onClick={handleLinkClick} className="hover:text-green-300 transition-colors flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-400"></span> {t("footer.services")}</Link></li>
            <li><Link to="/contact" onClick={handleLinkClick} className="hover:text-green-300 transition-colors flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-400"></span> {t("footer.contact")}</Link></li>
            <li><Link to="/blogs" onClick={handleLinkClick} className="hover:text-green-300 transition-colors flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-400"></span> {t("footer.blog")}</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-xl font-bold mb-6 border-b border-white/20 pb-2 inline-block">{t("footer.newsletter")}</h4>
          <p className="text-green-50/80 text-sm mb-4 leading-relaxed">{t("footer.newsletterDesc")}</p>
          <form className="flex items-center bg-white/10 backdrop-blur-sm rounded-full overflow-hidden border border-white/20 focus-within:ring-2 focus-within:ring-green-400 transition-all">
            <input
              type="email"
              placeholder={t("footer.emailPlaceholder")}
              className="w-full px-5 py-2.5 bg-transparent text-white text-sm outline-none placeholder-white/50"
            />
            <button
              type="submit"
              className="bg-white text-[#2b5d39] px-6 py-2.5 text-sm font-bold hover:bg-green-100 transition-colors"
            >
              {t("footer.subscribe")}
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-bold mb-6 border-b border-white/20 pb-2 inline-block">{t("footer.contactUs")}</h4>
          <div className="space-y-3 text-sm text-green-50/90">
            <p className="flex items-center gap-2">support@hygenixcropcare.com</p>
            <p className="flex items-center gap-2">+91 98765 43210</p>
          </div>
          <div className="flex space-x-5 mt-8 text-white text-xl">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-green-300 transition-colors transform hover:scale-110">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-green-300 transition-colors transform hover:scale-110">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-green-300 transition-colors transform hover:scale-110">
              <FaInstagram />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-green-300 transition-colors transform hover:scale-110">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="my-10 border-t border-white/10" />

      {/* Bottom Legal Bar */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] text-green-50/60 font-medium tracking-wider space-y-4 md:space-y-0">
        <p className="uppercase">&copy; {new Date().getFullYear()} Hygenix CropCare. {t("footer.rightsReserved")}</p>
        <div className="flex space-x-6 uppercase">
          <Link to="/terms" onClick={handleLinkClick} className="hover:text-white transition-colors">{t("footer.terms")}</Link>
          <Link to="/privacy" onClick={handleLinkClick} className="hover:text-white transition-colors">{t("footer.privacy")}</Link>
          <Link to="/cookies" onClick={handleLinkClick} className="hover:text-white transition-colors">{t("footer.cookies")}</Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] text-white font-medium tracking-wider space-y-4 md:space-y-0">
        <p className="uppercase">developed and Managed by Samprakshi Infinity Solution Pvt. Ltd.</p>
      </div>
    </footer>
  );
};

export default Footer;
