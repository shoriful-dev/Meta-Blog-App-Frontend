import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-accent text-pretty py-8">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-center gap-8">
          {/* about section */}
          <div className="">
            <h3 className="text-lg font-semibold mb-4">About Us</h3>
            <p className="text-gray-700">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit,
              Blanditiis eius facere porro cupiditate mollitia minus, velit, quo
              vel ad, enim architecto! Enim, voluptatum adipisci.
            </p>
            <div className="mt-5">
              <p className="text-base">
                <strong>Email:</strong> info@meta.net
              </p>
              <p className="text-base">
                <strong>Phone:</strong> +880 1890 382409
              </p>
            </div>
          </div>
          {/* Quick links */}
          <div className="md:pl-16">
            <h3 className="text-lg font-semibold mb-4">Quick Link</h3>
            <ul className="space-y-2">
              <li>
                <Link to={'/'}>Home</Link>
              </li>
              <li>
                <Link to={'/about'}>About</Link>
              </li>
              <li>
                <Link to={'/blog'}>Blog</Link>
              </li>
              <li>
                <Link to={'/author'}>Author</Link>
              </li>
              <li>
                <Link to={'/contact'}>Contact</Link>
              </li>
            </ul>
          </div>
          {/* Category */}
          <div className="">
            <h3 className="text-lg font-semibold mb-4">Quick Link</h3>
            <ul className="space-y-2">
              <li>
                <Link to={'/'}>Lifestyle</Link>
              </li>
              <li>
                <Link to={'/'}>Technology</Link>
              </li>
              <li>
                <Link to={'/'}>Travel</Link>
              </li>
              <li>
                <Link to={'/'}>Business</Link>
              </li>
              <li>
                <Link to={'/'}>Economy</Link>
              </li>
            </ul>
          </div>
          {/* News Letter */}
          <div className="bg-white hidden sm:block rounded-md">
            <div className="px-6 py-6 text-center">
              <h3 className="text-lg font-semibold mb-4">Weekly Newsletter</h3>
              <p className="text-gray-500 text-sm mb-2">
                Get blog articles and offers via email
              </p>
              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="bg-gray-100 text-black rounded-lg py-2 px-4 w-full focus:outline-none"
                />
                <button type='submit' className='bg-secondary text-white rounded-lg py-2 px-4 w-full'>Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
