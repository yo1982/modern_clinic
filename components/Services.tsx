
import React from 'react';
import { HeartPulseIcon, ToothIcon, BabyIcon, BrainIcon, BoneIcon, EyeIcon } from './icons';

const ServiceCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 text-center transform hover:-translate-y-2">
    <div className="mx-auto bg-blue-100 text-blue-600 w-20 h-20 rounded-full flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);


const Services: React.FC = () => {
  const services = [
    { icon: <HeartPulseIcon className="w-10 h-10" />, title: "أمراض القلب", description: "تشخيص وعلاج أمراض القلب والشرايين بأحدث الطرق." },
    { icon: <ToothIcon className="w-10 h-10" />, title: "طب الأسنان", description: "خدمات متكاملة لصحة الفم والأسنان، من التجميل إلى الجراحة." },
    { icon: <BabyIcon className="w-10 h-10" />, title: "طب الأطفال", description: "رعاية شاملة لصحة أطفالكم منذ الولادة وحتى سن المراهقة." },
    { icon: <BrainIcon className="w-10 h-10" />, title: "الأمراض العصبية", description: "تشخيص وعلاج اضطرابات الجهاز العصبي المركزي والمحيطي." },
    { icon: <BoneIcon className="w-10 h-10" />, title: "العظام والمفاصل", description: "علاج الإصابات الرياضية وأمراض العظام والمفاصل المزمنة." },
    { icon: <EyeIcon className="w-10 h-10" />, title: "طب العيون", description: "فحوصات دقيقة وعلاجات متقدمة لجميع مشاكل الإبصار." },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">خدماتنا الطبية</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">نقدم مجموعة واسعة من الخدمات الطبية لتلبية كافة احتياجاتكم الصحية.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
