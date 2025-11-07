import React, { useContext, useEffect, useState } from 'react';
import BlogCard from './BlogCard';
import { BlogContext } from '../../context/BlogSearchContext';
import Loading from '../../components/Loading';

const BlogList = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { searchTerm } = useContext(BlogContext);
  const [blogs, setBlogs] = useState([]);
  const [showBlogs, setShowBlogs] = useState(6);
  useEffect(() => {
    fetch('https://meta-blog-app-backend.vercel.app/blogs')
      .then(response => response.json())
      .then(data => {
        setBlogs(data.blogs);
        setIsLoading(false);
      })
      .catch(error => console.error('Error fatching Blog Data', error));
  }, []);

  // filter blogs based on title description and author
  const filteredBlogs = blogs.filter(
    blog =>
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.author.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // handle view more blog
  const handleMoreBlog = () => {
    setShowBlogs(prev => prev + 3);
  };
  if (isLoading) return <div>Loading...</div>;
  return (
    <div className="container mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {filteredBlogs.slice(0, showBlogs).map((blog, index) => (
          <BlogCard key={index} blog={blog} />
        ))}
      </div>
      {showBlogs < filteredBlogs.length && (
        <div className="flex items-center justify-center mt-8 mb-5">
          <button
            onClick={handleMoreBlog}
            className="bg-secondary text-white hover:bg-secondary/80 font-semibold flex items-center justify-center px-6 py-2 gap-1 rounded-md"
          >
            View More
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogList;
