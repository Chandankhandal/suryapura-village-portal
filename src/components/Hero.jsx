import React, { useState } from 'react';
import { translations } from '../translations';
import leader from '../assets/leader.avif';
import dev1img from '../assets/Development 1.webp';
import dev2img from '../assets/Development 2.webp';
import edu1img from '../assets/Education 1.webp';
import edu2img from '../assets/Education 2.avif';
import far1img from '../assets/Farmer Help 1.avif';
import far2img from '../assets/Farmer Help 2.webp';
import com1img from '../assets/Community Center 1.webp';
import com2img from '../assets/Community Center 2.webp';
import lea1img from '../assets/Leader Contribution 1.webp';
import lea2img from '../assets/Leader Contribution 2.webp';

const Hero = ({ lang }) => {

    const [isExpanded, setIsExpanded] = useState(false);
    const [activeImage, setActiveImage] = useState(null);
    const fullDescription = translations[lang].leaderBio;

    return (
        <div className='pt-24 px-6'>

            <div className='relative w-full h-[60vh] rounded-2xl overflow-hidden shadow-lg'
                style={{ height: '60vh', minHeight: '600px' }}>

                <img src={leader}
                    alt="Visionary Leader"
                    className='w-full h-full object-contain'
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }} />

                <div className='absolute bottom-0 left-0 w-full md:w-1/3 p-6 bg-black/60 backdrop-blur-sm text-white z-10'>
                    <h2 className='text-2xl font-bold mb-2'>{translations[lang].leaderName}</h2>
                    <p className='text-sm leading-relaxed'>
                        {isExpanded ? fullDescription : `${fullDescription.slice(0, 100)}`}
                        <button onClick={() => setIsExpanded(!isExpanded)}
                            className='text-indigo-300 font-bold ml-1 focus:outline-none'>
                            {isExpanded ? "Show Less" : "..."}</button>
                    </p>
                </div>
            </div>

            <div className='mt-16 w-full overflow-hidden'>
                <div className='flex flex-row whitespace-nowrap gap-6 animate-marquee p-8'>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={dev1img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(dev1img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Development Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={dev2img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(dev2img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Development Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={edu1img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(edu1img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Education Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={edu2img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(edu2img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Education Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={far1img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(far1img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Farmer Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={far2img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(far2img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Farmer Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={com1img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(com1img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Community Center Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={com2img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(com2img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Community Center Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={lea1img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(lea1img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Leader Contribution Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={lea2img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(lea2img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Leader Contribution Image
                        </div>
                    </div>

                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={dev1img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(dev1img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Development Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={dev2img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(dev2img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Development Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={edu1img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(edu1img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Education Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={edu2img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(edu2img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Education Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={far1img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(far1img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Farmer Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={far2img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(far2img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Farmer Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={com1img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(com1img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Community Center Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={com2img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(com2img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Community Center Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={lea1img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(lea1img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Leader Contribution Image
                        </div>
                    </div>
                    <div className='shrink-0 w-64 h-40 bg-stone-200 rounded-xl flex items-center justify-center font-semibold text-gray-700 shadow-sm border border-stone-300 relative'>
                        <img
                            src={lea2img}
                            alt="Development"
                            className='w-full h-full object-cover' />
                        <div onClick={() => setActiveImage(lea2img)}
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-2 text-center text-xs font-semibold text-white'>
                            Leader Contribution Image
                        </div>
                    </div>



                </div>
            </div>

            {activeImage !== null && (
                <div className='fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center p-4'>
                    
                    <button 
                    onClick={() => setActiveImage(null)}
                    className='absolute top-6 right-6 text-white text-4xl focus:outline-none cursor-pointer'    >
                        &times;
                    </button>

                    <div className='max-w-4xl max-h-[80vh]'>
                        <img 
                        src="{activeImage}" 
                        alt="Enalarged View" 
                        className='max-w-full max-h-[80vh] object-contain rounded-lg'/>
                    </div>

                </div>
            )}

        </div>
    )
}

export default Hero;