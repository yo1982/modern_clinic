
import React from 'react';
import { StethoscopeIcon, PhoneIcon, MailIcon, FacebookIcon, TwitterIcon, InstagramIcon } from './icons';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-gray-800 text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-right">
          
          <div className="mb-6 md:mb-0">
            <h3 className="text-xl font-bold mb-4">اتصل بنا</h3>
            <ul className="space-y-3">
              <li className="flex items-center justify-center md:justify-start gap-3">
                <PhoneIcon className="w-5 h-5 text-blue-400" />
                <span>+966 12 345 6789</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3">
                <MailIcon className="w-5 h-5 text-blue-400" />
                <span>contact@clinic.com</span>
              </li>
            </ul>
          </div>

          <div className="mb-6 md:mb-0">
             <h3 className="text-xl font-bold mb-4">روابط سريعة</h3>
             <ul className="space-y-2">
                <li><a href="#about" className="hover:text-blue-400 transition-colors">من نحن</a></li>
                <li><a href="#services" className="hover:text-blue-400 transition-colors">خدماتنا</a></li>
                <li><a href="#doctors" className="hover:text-blue-400 transition-colors">الأطباء</a></li>
                <li><a href="#booking" className="hover:text-blue-400 transition-colors">حجز موعد</a></li>
             </ul>
          </div>

          <div className="mb-6 md:mb-0">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <StethoscopeIcon className="w-8 h-8 text-blue-400" />
              <span className="text-2xl font-bold">عيادتنا</span>
            </div>
            <p className="text-gray-400">رعاية صحية متميزة لحياة أفضل.</p>
            <div className="flex justify-center md:justify-start gap-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><FacebookIcon className="w-6 h-6" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><TwitterIcon className="w-6 h-6" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><InstagramIcon className="w-6 h-6" /></a>
            </div>
          </div>

        </div>
        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} عيادتنا. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
