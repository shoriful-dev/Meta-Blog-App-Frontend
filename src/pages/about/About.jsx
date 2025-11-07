import React from 'react';
import NewsLetter from '../home/NewsLetter';
import Reveal from '../../animation/Reveal';

const About = () => {
  return (
    <section className="pt-28 pb-5">
      <div className="container max-w-7xl px-4 mx-auto">
        {/* hero */}
        <Reveal>
          <div className="text-center">
            <h1 className="text-4xl font-semibold">About Us</h1>
            <p className="mt-5 mb-10">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Magnam
              non sequi suscipit hic quaerat, debitis totam enim sint! Beatae,
              quasi. Ratione corporis quasi debitis veniam labore, non facilis
              saepe. Quae odio obcaecati quisquam, vitae recusandae veniam enim
              tempora, ea distinctio nisi dolore voluptatem! Maxime, expedita!
            </p>
          </div>
        </Reveal>
        {/* mission */}
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-20">
            <div className="">
              <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
              <p className="mb-4">
                We are dedicated to providing the best solutions for our
                customers by focusing on quality, innovation, and customer
                satisfaction. our mission is to help you succced in the digital
                age by delivering relable and impactful digital products and
                services.
              </p>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Corrupti quo esse optio nostrum impedit, pariatur ratione nulla
                adipisci sed repellat reiciendis ab consectetur non commodi
                neque ad nesciunt atque voluptates, qui porro ut! Dolorum, iste
                vitae consectetur deleniti eveniet ea.
              </p>
            </div>
            <div className="">
              <img
                src="https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg"
                alt=""
                className="w-full md:h-96 rounded-lg shadow-lg hover:scale-95 transition-all duration-300"
              />
            </div>
          </div>
        </Reveal>
        {/* vission */}
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-20">
            <div className="order-1 md:order-2">
              <h2 className="text-3xl font-semibold mb-4">Our Vission</h2>
              <p className="mb-4">
                We are dedicated to providing the best solutions for our
                customers by focusing on quality, innovation, and customer
                satisfaction. our mission is to help you succced in the digital
                age by delivering relable and impactful digital products and
                services.
              </p>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Corrupti quo esse optio nostrum impedit, pariatur ratione nulla
                adipisci sed repellat reiciendis ab consectetur non commodi
                neque ad nesciunt atque voluptates, qui porro ut! Dolorum, iste
                vitae consectetur deleniti eveniet ea.
              </p>
            </div>
            <div className="order-2 md:order-1">
              <img
                src="https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg"
                alt=""
                className="w-full md:h-96 rounded-lg shadow-lg hover:scale-95 transition-all duration-300"
              />
            </div>
          </div>
        </Reveal>
        {/* team section */}
        <Reveal>
          <div className="">
            <h2 className="text-3xl text-center font-semibold mb-12">
              Meet Our Team
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:scale-95 transition-all duration-200 cursor-pointer">
                <img
                  src="https://images.pexels.com/photos/2422294/pexels-photo-2422294.jpeg"
                  alt=""
                  className="size-32 rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl text-gray-700">John Doe</h3>
                <p className="text-gray-500">CEO</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:scale-95 transition-all duration-200 cursor-pointer">
                <img
                  src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg"
                  alt=""
                  className="size-32 rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl text-gray-700">John Doe</h3>
                <p className="text-gray-500">CEO</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:scale-95 transition-all duration-200 cursor-pointer">
                <img
                  src="https://images.pexels.com/photos/1015568/pexels-photo-1015568.jpeg"
                  alt=""
                  className="size-32 rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl text-gray-700">John Doe</h3>
                <p className="text-gray-500">CEO</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:scale-95 transition-all duration-200 cursor-pointer">
                <img
                  src="https://images.pexels.com/photos/3184421/pexels-photo-3184421.jpeg"
                  alt=""
                  className="size-32 rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl text-gray-700">John Doe</h3>
                <p className="text-gray-500">CEO</p>
              </div>
            </div>
          </div>
        </Reveal>
        {/* banner */}
        <NewsLetter btn={'Contact Us'} />
      </div>
    </section>
  );
};

export default About;
