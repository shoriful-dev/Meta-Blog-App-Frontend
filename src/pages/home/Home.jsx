import React from 'react';
import Banner from '../../components/Banner';
import BlogList from '../blogs/BlogList';
import NewsLetter from './NewsLetter';

const Home = () => {
  return (
    <section className="max-w-7xl container mx-auto px-4 py-3">
      <Banner />
      <BlogList/>
      <NewsLetter btn={'Sign Up'}/>
    </section>
  );
};

export default Home;
