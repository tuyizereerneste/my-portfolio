import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import Menu from "./Menu";
import Footer from "./Footer";



const BlogPage = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Building Scalable Backend APIs: Best Practices",
      excerpt: "Learn how to design and build scalable backend APIs using Node.js, Express, and MongoDB. This guide covers best practices for performance, security, and maintainability.",
      author: "Ernest TUYIZERE",
      date: "August 20, 2025",
      image: "/image61.jpg",
    },
    {
      id: 2,
      title: "The Future of Web Development: Trends to Watch",
      excerpt: "Explore the latest trends in web development, from serverless architecture to AI-powered tools. Stay ahead of the curve with these insights.",
      author: "Ernest TUYIZERE",
      date: "August 15, 2025",
      image: "/image61.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-[#010101]">
      <Menu />
      <section className="w-full pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <header className="flex justify-center mb-12">
            <Card className="bg-black border-[3px] border-[#28da43] w-[229px] h-[47px] flex items-center justify-center">
              <CardContent className="p-0">
                <h2 className="font-extrabold text-white text-lg tracking-[0] leading-[normal]">
                  BLOG
                </h2>
              </CardContent>
            </Card>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {blogPosts.map((post) => (
              <Card
                key={post.id}
                className="bg-black rounded-[10px] border-2 border-[#28da43] overflow-hidden hover:shadow-lg hover:shadow-[#28da43]/20 transition-all"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="font-bold text-white text-xl mb-3">{post.title}</h3>
                  <p className="font-normal text-[#cccccc] text-sm mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-bold text-[#28da43] text-sm">{post.author}</span>
                    <span className="font-normal text-[#7f7b7b] text-sm">{post.date}</span>
                  </div>
                  <Button
                    className="w-full h-[40px] bg-[#28da43] text-black font-bold hover:bg-[#22b838] transition-colors border-0"
                  >
                    Read more
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default BlogPage;