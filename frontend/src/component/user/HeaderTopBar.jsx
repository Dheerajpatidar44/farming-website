import React from "react";
import { useTranslation } from "react-i18next";

const HeaderTopBar = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('i18nextLng', lang); // optional: persist language
  };

  return (
    <div className="bg-green-900 text-white text-sm flex justify-between items-center px-6 py-2 fixed top-0 w-full z-50">
      <div>
        Toll Free: <a href="tel:+18001234567" className="underline">1800-123-4567</a>
      </div>
      <div>
        <select
          value={i18n.language}
          onChange={(e) => changeLanguage(e.target.value)}
          className="bg-green-900 border border-green-700 rounded px-2 py-1"
        >
          <option value="en">English</option>
          <option value="hi">हिन्दी</option>
        </select>
      </div>
    </div>
  );
};

export default HeaderTopBar;
