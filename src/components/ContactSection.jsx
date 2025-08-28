import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";

const ContactSection = () => {
  const socialLinks = [
    { name: "GitHub", url: "https://github.com/tuyizereerneste", icon: <FaGithub className="text-2xl text-[#28da43]" /> },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/tuyizere-erneste-423b831bb/", icon: <FaLinkedin className="text-2xl text-[#28da43]" /> },
    { name: "Twitter", url: "https://twitter.com/ernesttuyizere", icon: <FaTwitter className="text-2xl text-[#28da43]" /> },
    { name: "Email", url: "mailto:ernesttuyizere@example.com", icon: <FaEnvelope className="text-2xl text-[#28da43]" /> },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! I'll get back to you soon.");
  };

  return (
    <section id="contact-me" className="w-full bg-[#010101] mt-[10px] py-16">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex justify-center mb-12">
          <Card className="bg-black border-[3px] border-[#28da43] w-[229px] h-[47px] flex items-center justify-center">
            <CardContent className="p-0">
              <h2 className="font-extrabold text-white text-lg tracking-[0] leading-[normal]">
                CONTACT ME
              </h2>
            </CardContent>
          </Card>
        </div>
        <div className="text-center mb-12">
          <p className="font-normal text-white text-[15px] max-w-[680px] mx-auto">
            Feel free to reach out if you have any questions, want to collaborate, or just say hello!
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-[1200px] mx-auto">
          {/* Contact Form */}
          <div className="space-y-6">
            <h3 className="font-bold text-white text-base mb-8">Send me a message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                placeholder="Your Name"
                className="w-full h-[50px] bg-[#1a1a1a] rounded-[10px] border border-[#28da43] font-bold text-white placeholder:text-[#7f7b7b] focus:border-[#28da43] focus:ring-0 p-4"
                required
              />
              <Input
                type="email"
                placeholder="Your Email"
                className="w-full h-[50px] bg-[#1a1a1a] rounded-[10px] border border-[#28da43] font-bold text-white placeholder:text-[#7f7b7b] focus:border-[#28da43] focus:ring-0 p-4"
                required
              />
              <Textarea
                placeholder="Your Message"
                className="w-full h-[150px] bg-[#1a1a1a] rounded-[10px] border border-[#28da43] font-bold text-white placeholder:text-[#7f7b7b] resize-none focus:border-[#28da43] focus:ring-0 p-4"
                required
              />
              <Button
                type="submit"
                className="w-[150px] h-[40px] bg-[#28da43] text-black font-bold hover:bg-[#22b838] transition-colors"
              >
                Send Message
              </Button>
            </form>
          </div>

          {/* Social Links */}
          <div className="space-y-6">
            <h3 className="font-bold text-white text-base mb-8">Connect with me</h3>
            <p className="font-normal text-white text-[15px] mb-8">
              Let’s connect and discuss opportunities, ideas, or just share insights!
            </p>
            <div className="flex flex-wrap gap-4 justify-start">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center w-[80px] h-[80px] bg-[#1a1a1a] rounded-[10px] border border-[#28da43] hover:bg-[#28da431a] transition-colors"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;