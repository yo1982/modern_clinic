
import React from 'react';

const Location: React.FC = () => {
  return (
    <section id="location" className="relative h-96">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.644122114298!2d-118.2436849847895!3d34.05223498060591!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c634251ab35b%3A0x19327863e41c2c2e!2sLos%20Angeles%20City%20Hall!5e0!3m2!1sen!2sus!4v1628000000000!5m2!1sen!2sus"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={true}
        loading="lazy"
        title="موقع العيادة"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </section>
  );
};

export default Location;
