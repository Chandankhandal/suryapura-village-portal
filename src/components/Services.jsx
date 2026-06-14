import React, { useState } from 'react';
import { translations } from '../translations';

const Services = ({ lang }) => {

    return (
        <section id='services'
            className='py-20 bg-gray-100'>

            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
                {translations[lang].servicesTitle}
            </h2>

            <div className='grid grid-cols-1 gap-8 md:grid-cols-2 max-w-6xl mx-auto px-6'>

                <div className='flex flex-col gap-6'>
                    <h3>Available Services</h3>
                    <button
                        className="transition-all duration-500 p-6 rounded-xl flex flex-col items-start text-left border border-transparent w-full bg-gray-50 shadow-none hover:bg-white hover:shadow-xl hover:border-indigo-100"
                        onClick={() => alert("Redirecting to the land Records")}
                    >
                        <div>01</div>
                        <h3>{translations['en'].service1Title}</h3>
                        <p>{translations['en'].service1Desc}</p>
                    </button>
                    <button
                        className="transition-all duration-500 p-6 rounded-xl flex flex-col items-start text-left border border-transparent w-full bg-gray-50 shadow-none hover:bg-white hover:shadow-xl hover:border-indigo-100"
                        onClick={() => alert("Redirecting to the land Records")}
                    >
                        <div>02</div>
                        <h3>{translations['en'].service2Title}</h3>
                        <p>{translations['en'].service2Desc}</p>
                    </button>
                    <button
                        className="transition-all duration-500 p-6 rounded-xl flex flex-col items-start text-left border border-transparent w-full bg-gray-50 shadow-none hover:bg-white hover:shadow-xl hover:border-indigo-100"
                        onClick={() => alert("Redirecting to the Public Grievance")}
                    >
                        <div>03</div>
                        <h3>{translations['en'].service3Title}</h3>
                        <p>{translations['en'].service4Desc}</p>
                    </button>
                    <button
                        className="transition-all duration-500 p-6 rounded-xl flex flex-col items-start text-left border border-transparent w-full bg-gray-50 shadow-none hover:bg-white hover:shadow-xl hover:border-indigo-100"
                        onClick={() => alert("Redirecting to the Education Portal")}
                    >
                        <div>04</div>
                        <h3>{translations['en'].service4Title}</h3>
                        <p>{translations['en'].service4Desc}</p>
                    </button>
                    <button
                        className="transition-all duration-500 p-6 rounded-xl flex flex-col items-start text-left border border-transparent w-full bg-gray-50 shadow-none hover:bg-white hover:shadow-xl hover:border-indigo-100"
                        onClick={() => alert("Redirecting to the Farmer's Help Desk")}
                    >
                        <div>05</div>
                        <h3>{translations['en'].service5Title}</h3>
                        <p>{translations['en'].service5Desc}</p>
                    </button>
                </div>

                <div className='flex flex-col gap-6'>
                    <h3>उपलब्ध सेवाएं</h3>
                    <button className="transition-all duration-500 p-6 rounded-xl flex flex-col items-start text-left border border-transparent w-full bg-gray-50 shadow-none hover:bg-white hover:shadow-xl hover:border-indigo-100"
                        onClick={() => alert("Redirecting to the land Records")}
                    >
                        <div>01</div>
                        <h3>{translations['hi'].service1Title}</h3>
                        <p>{translations['hi'].service1Desc}</p>
                    </button>
                    <button className="transition-all duration-500 p-6 rounded-xl flex flex-col items-start text-left border border-transparent w-full bg-gray-50 shadow-none hover:bg-white hover:shadow-xl hover:border-indigo-100"
                        onClick={() => alert("Redirecting to the Development Tracking")}
                    >
                        <div>02</div>
                        <h3>{translations['hi'].service2Title}</h3>
                        <p>{translations['hi'].service2Desc}</p>
                    </button>
                    <button className="transition-all duration-500 p-6 rounded-xl flex flex-col items-start text-left border border-transparent w-full bg-gray-50 shadow-none hover:bg-white hover:shadow-xl hover:border-indigo-100"
                        onClick={() => alert("Redirecting to the Public Grievance")}
                    >
                        <div>03</div>
                        <h3>{translations['hi'].service3Title}</h3>
                        <p>{translations['hi'].service3Desc}</p>
                    </button>
                    <button className="transition-all duration-500 p-6 rounded-xl flex flex-col items-start text-left border border-transparent w-full bg-gray-50 shadow-none hover:bg-white hover:shadow-xl hover:border-indigo-100"
                        onClick={() => alert("Redirecting to the Education Portal")}
                    >
                        <div>04</div>
                        <h3>{translations['hi'].service4Title}</h3>
                        <p>{translations['hi'].service4Desc}</p>
                    </button>
                    <button className="transition-all duration-500 p-6 rounded-xl flex flex-col items-start text-left border border-transparent w-full bg-gray-50 shadow-none hover:bg-white hover:shadow-xl hover:border-indigo-100"
                        onClick={() => alert("Redirecting to the Farmer's Help Desk")}
                    >
                        <div>05</div>
                        <h3>{translations['hi'].service5Title}</h3>
                        <p>{translations['hi'].service5Desc}</p>
                    </button>
                </div>

            </div>
        </section >
    );
};

export default Services