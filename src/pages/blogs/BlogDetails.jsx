import React from 'react';
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import Loading from '../../components/Loading';

const BlogDetails = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [isloading, setIsloading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await axios.get(
          `https://meta-blog-app-backend.vercel.app/blogs/${id}`
        );
        setBlog(response.data.blog);
        setIsloading(false);
      } catch (error) {
        console.log('Error getting single blogs', error);
      }
    };
    fetchBlog();
    window.scrollTo(0, 0);
  }, [id]);
  if (isloading) return <Loading />;
  return (
    <div className="container max-w-7xl mx-auto px-4 py-24">
      <div className="">
        <h2 className="text-3xl font-bold mb-4">{blog?.title}</h2>
        <div className="flex items-center mb-4">
          <img
            src={blog?.author?.image}
            alt=""
            className="w-10 h-10 rounded-full mr-3"
          />
          <div className="">
            <p className="text-lg font-medium">{blog?.author?.name}</p>
            <p className="text-gray-500">
              {blog?.date ? (
                <span>{new Date(blog.date).toLocaleDateString()}</span>
              ) : (
                <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
              )}
            </p>
          </div>
        </div>
        <img
          src={blog?.image}
          alt=""
          className="w-full md:h-[580px] rounded-md object-cover mb-4"
        />
        <div className="space-y-4">
          <p>{blog.description}</p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto iste
            exercitationem perspiciatis, reprehenderit impedit esse dolores
            aspernatur assumenda porro tenetur necessitatibus corporis deserunt
            expedita repudiandae deleniti incidunt. Sunt consequuntur sint
            quidem vero! Eius, rerum? Numquam eos ipsam suscipit libero totam.
            Quis cupiditate adipisci voluptate, ea id nesciunt consequatur.
            Incidunt excepturi modi quas architecto quasi? Nulla voluptatum
            debitis, maiores officia eveniet quia in delectus inventore
            architecto harum nam cumque iste ad illo fugit consequuntur optio
            vel explicabo impedit est! Atque explicabo laudantium libero,
            aspernatur, alias impedit quibusdam, natus ipsam consectetur
            blanditiis saepe? Ducimus voluptatum enim at numquam aliquam,
            temporibus voluptates illum unde ut quibusdam laboriosam beatae. Non
            dolorem asperiores ex eligendi, aperiam repellendus voluptatem nihil
            expedita blanditiis quasi praesentium odit officia nostrum possimus
            quam illum ut quod, explicabo enim est quibusdam id at officiis.
            Laudantium aut, officia impedit ab pariatur totam magnam ut illo
            amet nam omnis culpa praesentium veniam, fugiat commodi voluptatum,
            et animi! Expedita vitae nulla esse quia exercitationem eius. Dicta
            et, doloremque at ipsam laboriosam error saepe, voluptatem earum sed
            sunt nulla quam aut odio. Sunt nostrum culpa sequi odit odio aliquid
            ab sed, tenetur, exercitationem fugit veritatis quod minus deserunt
            molestias recusandae omnis, sint doloribus nisi laudantium.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
