
import React from 'react';
import { HeartPulseIcon, MicroscopeIcon, UsersIcon } from './icons';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string; }> = ({ icon, title, description }) => (
  <div className="flex items-start gap-4">
    <div className="flex-shrink-0 bg-blue-100 text-blue-600 p-3 rounded-full">
      {icon}
    </div>
    <div>
      <h3 className="text-xl font-bold mb-1">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  </div>
);


const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">أهلاً بكم في عيادتنا</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">مكانكم الأول للحصول على رعاية صحية متميزة وشخصية.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <FeatureCard 
              icon={<UsersIcon className="w-7 h-7" />}
              title="فريق طبي متخصص"
              description="نخبة من الأطباء والاستشاريين في مختلف التخصصات لضمان أفضل النتائج."
            />
            <FeatureCard 
              icon={<MicroscopeIcon className="w-7 h-7" />}
              title="أحدث التقنيات"
              description="نستخدم أحدث الأجهزة والمعدات الطبية لتشخيص وعلاج دقيق وفعال."
            />
            <FeatureCard 
              icon={<HeartPulseIcon className="w-7 h-7" />}
              title="رعاية تتمحور حول المريض"
              description="نضع راحتكم وصحتكم في مقدمة أولوياتنا، مع خطط علاجية مصممة خصيصًا لكم."
            />
          </div>
          <div>
            <img src="https://picsum.photos/600/400?random=2" alt="داخل العيادة" className="rounded-lg shadow-xl w-full h-auto object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
