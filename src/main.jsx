import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/home/Home.jsx';
import Blogs from './pages/blogs/Blogs.jsx';
import About from './pages/about/About.jsx';
import Contact from './pages/contact/Contact.jsx';
import AddBlogs from './pages/blogs/Add-Blogs/AddBlogs.jsx';
import ManageBlogs from './pages/blogs/Add-Blogs/manageBlog/ManageBlogs.jsx';
import UpdateBlog from './pages/blogs/Add-Blogs/manageBlog/UpdateBlog.jsx';
import BlogDetails from './pages/blogs/BlogDetails.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App/>,
    children: [
      {
        path: '/',
        element: <Home/>
      },
      {
        path: '/blogs',
        element: <Blogs/>
      },
      {
        path: '/blogs/:id',
        element: <BlogDetails/>
      },
      {
        path: '/about',
        element: <About/>
      },
      {
        path: '/add-blog',
        element: <AddBlogs/>
      },
      {
        path: '/manage-blog',
        element: <ManageBlogs/>
      },
      {
        path: '/blogs/edit/:id',
        element: <UpdateBlog/>
      },
      {
        path: '/contact',
        element: <Contact/>
      },
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
