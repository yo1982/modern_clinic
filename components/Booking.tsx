
import React, { useState } from 'react';

const Booking: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', date: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Here you would typically send the data to a server/API
    console.log('Booking Data:', formData);
    setIsSubmitted(true);
    // Reset form after a delay
    setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', phone: '', email: '', date: '', message: '' });
    }, 5000);
  };

  return (
    <section id="booking" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">حجز موعد</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">املأ النموذج التالي لحجز موعدك بسهولة وسنقوم بالتواصل معك للتأكيد.</p>
        </div>
        <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-xl shadow-lg">
          {isSubmitted ? (
            <div className="text-center p-8 bg-green-100 text-green-800 rounded-lg">
              <h3 className="text-2xl font-bold mb-2">شكراً لك!</h3>
              <p>تم استلام طلبك بنجاح. سنتصل بك قريباً لتأكيد الموعد.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل</label>
                  <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
                  <input type="tel" name="phone" id="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
                <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">التاريخ المفضل</label>
                <input type="date" name="date" id="date" required value={formData.date} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">رسالة (اختياري)</label>
                <textarea name="message" id="message" rows={4} value={formData.message} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"></textarea>
              </div>
              <div className="text-center">
                <button type="submit" className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-12 rounded-full text-lg transition duration-300 shadow-md">
                  إرسال الطلب
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Booking;
