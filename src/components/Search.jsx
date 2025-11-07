import React, { useContext, useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { BlogContext } from '../context/BlogSearchContext';

const Search = () => {
  const { searchTerm, setSearchTerm } = useContext(BlogContext);
  const [inputValue, setInputValue] = useState('');
  const handleInputChange = e => {
    setInputValue(e.target.value);
  };
  const handleSearch = () => {
    setSearchTerm(inputValue)
  }
  console.log(searchTerm)
  return (
    <div className="relative">
      <input
        onChange={handleInputChange}
        type="text"
        placeholder="Search..."
        className="bg-[#F4F4F5] py-2 pl-4 pr-4 outline-none rounded-full"
      />
      <button>
        <FaSearch onClick={handleSearch} className="absolute right-3 top-2.5 hover:text-secondary" />
      </button>
    </div>
  );
};

export default Search;
