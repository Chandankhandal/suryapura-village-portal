import React from 'react';
import { translations } from '../translations';

const Footer = ({ lang }) => {
    return (
        <div className='bg-stone-900 text-stone-400 py-12 px-6 border-t border-stone-800'>

            <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-8'>

                <div>
                    <h4 className='text-white font-bold text-lg mb-3'>{translations[lang].heroTitle}</h4>
                    <p className="text-sm leading-relaxed text-stone-400 mt-2">{translations[lang].heroSubtitle}</p>
                </div>

                <div>
                    <h4 className="text-white font-bold text-lg mb-3">Contact Desk / संपर्क केंद्र</h4>
                    <p className="text-sm text-stone-400">Helpline: +91 94140 12345</p>
                    <p className="text-sm text-stone-400 mt-1">Support: +91 291 234567</p>
                </div>
            </div>

            <hr className='border-stone-800 my-6' />
            <p className="text-center text-xs text-stone-500">© 2026 Suryapura Village Portal. All rights reserved.</p>

        </div>
    )
}

export default Footer;