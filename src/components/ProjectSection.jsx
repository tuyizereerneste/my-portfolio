import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { FaLaptopCode, FaShoppingCart, FaTasks, FaHeartbeat } from "react-icons/fa";

const ProjectsSection = () => {
  const projects = [
    {
      title: "AgriFlow Attendance System",
      description:
        "A backend solution for managing farmer attendance, with APIs for tracking activities, notes, and images.",
      icon: <FaLaptopCode className="text-4xl text-[#28da43] mb-4" />,
    },
    {
      title: "E-Commerce API",
      description:
        "Scalable REST API for product management, user authentication, and secure payment integration.",
      icon: <FaShoppingCart className="text-4xl text-[#28da43] mb-4" />,
    },
    {
      title: "TaskFlow Management",
      description:
        "A task and project management backend with role-based access, notifications, and reporting.",
      icon: <FaTasks className="text-4xl text-[#28da43] mb-4" />,
    },
    {
      title: "HealthLink Platform",
      description:
        "Backend for a health monitoring app, handling patient records, appointments, and secure data storage.",
      icon: <FaHeartbeat className="text-4xl text-[#28da43] mb-4" />,
    },
  ];

  return (
    <section id="projects" className="w-full bg-[#010101] mt-[10px] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <header className="flex justify-center mb-16">
          <div className="bg-black border-[3px] border-solid border-[#28da43] px-16 py-2.5">
            <h2 className="[font-family:'Inter',Helvetica] font-extrabold text-white text-lg tracking-[0] leading-[normal]">
              PROJECTS
            </h2>
          </div>
        </header>
        <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`bg-[#010101] rounded-[10px] border border-solid border-[#28da43] h-[408px] flex-1 min-w-[300px] max-w-[350px] ${
                index === 3 ? "mx-auto" : ""
              }`}
            >
              <CardContent className="p-6 h-full flex flex-col items-center text-center">
                <div className="flex-1 flex flex-col items-center justify-center pt-8">
                  {project.icon}
                  <h3 className="mb-6 [font-family:'Inter',Helvetica] font-bold text-white text-[15px] tracking-[0] leading-[normal]">
                    {project.title}
                  </h3>
                  <p className="mb-8 [font-family:'Inter',Helvetica] font-normal text-white text-sm tracking-[0] leading-[normal] whitespace-pre-line">
                    {project.description}
                  </p>
                </div>
                <div className="flex justify-center">
                  <Button
                    variant="outline"
                    className="w-[150px] h-[30px] bg-[#010101] border-2 border-solid border-[#28da43] hover:bg-[#28da43]"
                  >
                    <span className="[font-family:'Inter',Helvetica] font-bold text-[#28da43] text-[15px] hover:text-[#010101]  tracking-[0] leading-[normal] whitespace-nowrap">
                      LINK
                    </span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;