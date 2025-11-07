import React, { createContext, useState } from 'react';

export const BlogContext = createContext();

export const BlogSearchContext = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState('');
  return (
    <BlogContext.Provider value={{ searchTerm, setSearchTerm }}>
      {children}
    </BlogContext.Provider>
  );
};
