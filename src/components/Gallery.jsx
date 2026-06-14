import React from 'react';
import { translations } from '../translations';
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

const Gallery = ({ lang }) => {

    const galleryItems = [
        { id: 1, image: dev1img, title: "Development Image 1" },
        { id: 2, image: dev2img, title: "Development Image 2" },
        { id: 3, image: edu1img, title: "Education Image 1" },
        { id: 4, image: edu2img, title: "Education Image 2" },
        { id: 5, image: far1img, title: "Farming Image 1" },
        { id: 6, image: far2img, title: "Farming Image 2" },
        { id: 7, image: com1img, title: "Community Image 1" },
        { id: 8, image: com2img, title: "Community Image 2" },
        { id: 9, image: lea1img, title: "Leader Image 1" },
        { id: 10, image: lea2img, title: "Leader Image 2" },
    ]

    return (
        <div className='py-16 px-6 max-w-7xl mx-auto'>
            <h2>{translations[lang].galleryTitle}</h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                {galleryItems.map((item) => (
                    <div
                        key={item.id}
                        className='h-64 relative rounded-xl overflow-hidden shadow-md'
                    >
                        <img src={item.image} alt="" className='w-full h-full object-cover' />
                        <div
                            className='absolute bottom-0 left-0 w-full bg-black/60 p-3 text-center text-xs font-semibold text-white'
                        >{item.title}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Gallery;