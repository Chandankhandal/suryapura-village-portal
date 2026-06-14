import React, { useState } from 'react';
import { translations } from '../translations'

const Navbar = ({ lang, setLang, isMenuOpen, setIsMenuOpen }) => {

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    return (
        <nav className='fixed top-0 left-0 w-full z-50 bg-sky-50 shadow-sm flex flex-col px-6 py-4 md:flex-row md:justify-between md:items-center'>
            <div className='flex justify-between items-center w-full md:w-auto'>
                <span className='font-bold text-lg text-gray-800'>सूर्यपुरा ग्राम विकास पोर्टल</span>
                <button
                    className='block md:hidden border px-2 py-1 rounded font-bold text-xl'
                    onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? "✕" : "☰"}
                </button>
            </div>

            <div className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 pt-4 md:pt-0`}>
                <a href="#home" className='hover:text-indigo-600 font-medium'>
                    {translations[lang].navSection1}
                </a>
                <a href="#gallery" className='hover:text-indigo-600 font-medium'>
                    {translations[lang].navSection2}
                </a>
                <div className='relative'
                    onMouseEnter={() => setIsDropdownOpen(true)}
                    onMouseLeave={() => setIsDropdownOpen(false)}>
                    <a href="#services" className='hover:text-indigo-600 font-medium flex items-center gap-1 transition-colors'>
                        {translations[lang].navSection3}
                        <span className="text-xs transition-transform duration-200 look">▼</span>
                    </a>
                    {isDropdownOpen && (
                        <div className='absolute top-full left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 mt-2 w-72 bg-white shadow-xl rounded-xl border border-gray-100 py-3 flex flex-col z-50 transition-all animate-fadeIn'>

                            <button
                                onClick={() => alert("Opening Land Records Portal...")}
                                className="w-full text-left px-5 py-2.5 hover:bg-indigo-50 group transition-colors flex flex-col"
                            >
                                <span className="font-semibold text-sm text-gray-900 group-hover:text-indigo-600 transition-colors">
                                    {translations[lang].service1Title}
                                </span>
                                <span className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                                    {translations[lang].service1Desc}
                                </span>
                            </button>

                            <button
                                onClick={() => alert("Opening Development Tracker...")}
                                className="w-full text-left px-5 py-2.5 hover:bg-indigo-50 group transition-colors flex flex-col border-t border-gray-50"
                            >
                                <span className="font-semibold text-sm text-gray-900 group-hover:text-indigo-600 transition-colors">
                                    {translations[lang].service2Title}
                                </span>
                                <span className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                                    {translations[lang].service2Desc}
                                </span>
                            </button>

                            <button
                                onClick={() => alert("Opening Grievance Portal...")}
                                className="w-full text-left px-5 py-2.5 hover:bg-indigo-50 group transition-colors flex flex-col border-t border-gray-50"
                            >
                                <span className="font-semibold text-sm text-gray-900 group-hover:text-indigo-600 transition-colors">
                                    {translations[lang].service3Title}
                                </span>
                                <span className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                                    {translations[lang].service3Desc}
                                </span>
                            </button>

                            <button
                                onClick={() => alert("Opening Education Portal...")}
                                className="w-full text-left px-5 py-2.5 hover:bg-indigo-50 group transition-colors flex flex-col border-t border-gray-50"
                            >
                                <span className="font-semibold text-sm text-gray-900 group-hover:text-indigo-600 transition-colors">
                                    {translations[lang].service4Title}
                                </span>
                                <span className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                                    {translations[lang].service4Desc}
                                </span>
                            </button>

                            <button
                                onClick={() => alert("Loading Kisan Subsidy Dashboard...")}
                                className="w-full text-left px-5 py-2.5 hover:bg-indigo-50 group transition-colors flex flex-col border-t border-gray-50"
                            >
                                <span className="font-semibold text-sm text-gray-900 group-hover:text-indigo-600 transition-colors">
                                    {translations[lang].service5Title}
                                </span>
                                <span className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                                    {translations[lang].service5Desc}
                                </span>
                            </button>

                        </div>
                    )}
                </div>
                <button
                    className='bg-indigo-600 text-white px-4 py-1.5 rounded-md text-sm font-semibold hover:bg-indigo-700 transition'
                    onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}>
                    {lang === 'en' ? 'हिन्दी' : 'English'}
                </button>
            </div>
        </nav>
    )
}

export default Navbar;