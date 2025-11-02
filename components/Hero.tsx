
import React from 'react';

const Hero: React.FC = () => {
  const scrollToBooking = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="relative bg-cover bg-center text-white h-[60vh] md:h-[80vh] flex items-center justify-center" 
      style={{ backgroundImage: "url('https://picsum.photos/1600/900?random=1')" }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in-down">رعاية صحية تثق بها</h1>
        <p className="text-lg md:text-2xl mb-8 max-w-3xl mx-auto animate-fade-in-up">نقدم لكم أفضل الخدمات الطبية بأحدث التقنيات على أيدي أمهر الأطباء.</p>
        <a 
          href="#booking"
          onClick={scrollToBooking}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 duration-300 shadow-lg"
        >
          احجز موعدك الآن
        </a>
      </div>
    </section>
  );
};

export default Hero;
