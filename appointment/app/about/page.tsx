import React from 'react'
import Image from 'next/image'
import Carousel from '@/components/DcotorCaroussel'

const AboutPage = () => {
  return (
    <div className="in-h-screen bg-gray-100 text-slate-800 font-sans">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-slate-400 to-gray-200 h-[400px]">
        <div className="container mx-auto px-6 py-20">
          <div className="flex items-center gap-2 mb-6 justify-center lg:justify-start">
              <Image src="/assets/icons/logo-icon.svg" alt="logo" width={70} height={70} className='h-11 w-11 lg:h-16 lg:w-16'  />
            <h1 className="text-3xl md:text-5xl font-bold text-gray-700 "> 
              About Maria Care</h1>
          </div>
          <p className="text-base md:text-xl text-center md:text-left text-gray-600 italic max-w-2xl">
            Dedicated to providing exceptional healthcare <br/> services with compassion and expertise.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              At Maria Care, we are committed to delivering the highest quality healthcare services 
              through innovative medical solutions and personalized patient care. Our team of dedicated 
              healthcare professionals works tirelessly to ensure every patient receives the attention 
              and treatment they deserve.
            </p>
            <div className="flex gap-4">
              <div className="bg-blue-50 p-4 rounded-lg flex-1">
                <h3 className="font-bold text-blue-800 mb-2">24/7 Care</h3>
                <p className="text-sm text-gray-600">Round-the-clock medical support</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg flex-1">
                <h3 className="font-bold text-blue-800 mb-2">Expert Doctors</h3>
                <p className="text-sm text-gray-600">Experienced medical professionals</p>
              </div>
            </div>
          </div>
          <div className="relative h-[400px]">
            <Image
              src="/assets/images/hospital.jpg"
              alt="Maria Care Facility"
              fill
              className="object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Excellence</h3>
            <p className="text-gray-600">
              We strive for excellence in every aspect of our healthcare services, 
              maintaining the highest standards of medical care.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Compassion</h3>
            <p className="text-gray-600">
              Our approach to healthcare is rooted in empathy and understanding, 
              treating each patient with the care they deserve.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Innovation</h3>
            <p className="text-gray-600">
              We embrace the latest medical technologies and techniques to provide 
              the best possible care for our patients.
            </p>
          </div>
        </div>

        {/* Experience Section */}
        <div className="bg-gray-50 p-8 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[300px]">
              <Image
                src="/assets/images/experience.jpg"
                alt="Medical Experience"
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Years of Experience</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                With over two decades of experience in healthcare services, Maria Care 
                has been a trusted name in medical excellence. Our journey is marked by 
                countless success stories and satisfied patients who have experienced 
                our commitment to quality healthcare.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <span className="text-4xl font-bold text-blue-600">20+</span>
                  <p className="text-gray-600">Years of Service</p>
                </div>
                <div className="text-center">
                  <span className="text-4xl font-bold text-blue-600">50k+</span>
                  <p className="text-gray-600">Patients Served</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Doctor Carousel Section */}
        <Carousel />

        {/* Contact Section */}
        <div className="bg-white py-16">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Contact Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Get in Touch</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" 
                          strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Phone</h4>
                        <p className="text-gray-600">+224 621456348</p>
                        <p className="text-gray-600">+233 531757763</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" 
                          strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Email</h4>
                        <p className="text-gray-600">info@mariacare.com</p>
                        <p className="text-gray-600">support@mariacare.com</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" 
                        className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" 
                          strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" 
                          strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Location</h4>
                        <p className="text-gray-600">BP-224 Maria Healthcare </p>
                        <p className="text-gray-600">Medical District, Conakry, Guinea</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Hours</h4>
                        <p className="text-gray-600">Monday - Friday: 8:00 AM - 8:00 PM</p>
                        <p className="text-gray-600">Saturday - Sunday: 9:00 AM - 6:00 PM</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="h-[400px] rounded-md overflow-hidden shadow-md">
                <iframe 
                  title="Maria Care Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15740.050682357689!2d-13.722496143150309!3d9.507626849183898!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xf1cd09165fb2f8f%3A0xced159547560a99!2sKaloum%2C%20Conakry%2C%20Guinea!5e0!3m2!1sen!2sus!4v1753627839598!5m2!1sen!2sus"
                    width="100%"
                  height="100%"
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg border-0"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutPage;
