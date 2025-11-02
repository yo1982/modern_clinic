
import React from 'react';

interface Doctor {
  name: string;
  specialty: string;
  image: string;
}

const DoctorCard: React.FC<Doctor> = ({ name, specialty, image }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden text-center group">
    <div className="overflow-hidden">
        <img src={image} alt={name} className="w-full h-64 object-cover object-center group-hover:scale-110 transition-transform duration-300" />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-800">{name}</h3>
      <p className="text-blue-600 font-medium">{specialty}</p>
    </div>
  </div>
);


const Doctors: React.FC = () => {
  const doctors: Doctor[] = [
    { name: "د. أحمد المصري", specialty: "استشاري أمراض القلب", image: "https://picsum.photos/400/400?random=3" },
    { name: "د. فاطمة الزهراء", specialty: "أخصائية طب الأطفال", image: "https://picsum.photos/400/400?random=4" },
    { name: "د. يوسف شاهين", specialty: "جراح العظام والمفاصل", image: "https://picsum.photos/400/400?random=5" },
    { name: "د. ليلى مراد", specialty: "استشارية طب الأسنان", image: "https://picsum.photos/400/400?random=6" },
  ];

  return (
    <section id="doctors" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">تعرف على فريقنا الطبي</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">أطباؤنا ملتزمون بتقديم أعلى مستويات الرعاية لكم ولعائلاتكم.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor, index) => (
            <DoctorCard key={index} {...doctor} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Doctors;
