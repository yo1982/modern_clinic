
import React, { useState } from 'react';
import { StethoscopeIcon } from './icons';

const NavLink: React.FC<{ href: string; children: React.ReactNode; onClick?: () => void }> = ({ href, children, onClick }) => (
  <a
    href={href}
    onClick={onClick}
    className="block md:inline-block py-2 px-4 text-gray-700 hover:text-blue-600 transition-colors duration-300"
  >
    {children}
  </a>
);

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#about', text: 'من نحن' },
    { href: '#services', text: 'خدماتنا' },
    { href: '#doctors', text: 'الأطباء' },
    { href: '#booking', text: 'حجز موعد' },
    { href: '#contact', text: 'اتصل بنا' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-3">
        <div className="flex justify-between items-center">
          <a href="#" className="flex items-center gap-2 text-xl font-bold text-blue-700">
            <StethoscopeIcon className="w-8 h-8" />
            <span>عيادتنا</span>
          </a>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
               <a key={link.href} href={link.href} onClick={(e) => handleLinkClick(e, link.href)} className="py-2 px-4 text-gray-700 hover:text-blue-600 transition-colors duration-300">{link.text}</a>
            ))}
          </div>
          
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path></svg>
          </button>
        </div>
        
        {isOpen && (
          <div className="md:hidden mt-4">
            <nav className="flex flex-col items-center">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={(e) => handleLinkClick(e, link.href)} className="block w-full text-center py-2 px-4 text-gray-700 hover:bg-blue-50 rounded-md transition-colors duration-300">{link.text}</a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
