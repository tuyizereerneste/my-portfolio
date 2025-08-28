import React from "react";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";

const skillCards = [
  {
    title: "DESIGN",
    description:
      "I focus on planning and structuring systems that are scalable, secure, and efficient. This includes analyzing requirements, defining architectures, and ensuring a strong foundation before development begins.",
  },
  {
    title: "DEVELOPMENT",
    description:
      "I turn designs into working solutions by writing clean, reliable, and maintainable backend code. My goal is to build systems that perform well and integrate smoothly with other parts of the application.",
  },
  {
    title: "MAINTENANCE",
    description:
      "I provide continuous support to keep systems stable and up to date. From monitoring performance to fixing issues and adding improvements, I make sure applications remain reliable over time.",
  },
];

const AboutMeSection = () => {
  return (
    <section id="about-me" className="w-full bg-[#010101] py-16 px-8 mt-[10px]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-12">
          <Badge
            variant="outline"
            className="bg-black border-[3px] border-[#28da43] px-8 py-3 mb-8"
          >
            <span className="[font-family:'Inter',Helvetica] font-extrabold text-white text-lg tracking-[0] leading-[normal]">
              ABOUT ME
            </span>
          </Badge>
          <div className="max-w-4xl text-center">
            <p className="[font-family:'Inter',Helvetica] font-normal text-white text-sm tracking-[0] leading-[normal]">
              Technology for me has always been about solving real problems and
              creating systems that people can trust. Over time, I&apos;ve
              developed expertise in backend engineering, working with
              databases, APIs, and server-side logic to power applications that
              are both robust and efficient. What excites me most is the
              challenge of designing solutions that can scale and remain
              maintainable in the long run. Outside of coding, I enjoy
              continuous learning, exploring new technologies, and finding ways
              to apply them to impactful projects.
            </p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6 max-w-4xl mx-auto">
          {/* First Row: 2 Cards */}
          <div className="flex flex-col md:flex-row w-full gap-6">
            <Card className="bg-[#010101] rounded-[5px] border border-solid border-[#28da43] w-full md:w-1/2 h-auto min-h-[180px] flex flex-col p-4">
              <CardContent className="p-0 h-full flex flex-col">
                <div className="pb-3">
                  <h3 className="[font-family:'Inter',Helvetica] font-bold text-[#d9d9d9] text-[22px] text-center tracking-[4.08px] leading-[normal]">
                    {skillCards[0].title}
                  </h3>
                </div>
                <div className="flex-1 flex items-center px-2">
                  <p className="[font-family:'Open_Sans',Helvetica] font-normal text-[#d9d9d9] text-sm text-center leading-[1.4]">
                    {skillCards[0].description}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-[#010101] rounded-[5px] border border-solid border-[#28da43] w-full md:w-1/2 h-auto min-h-[180px] flex flex-col p-4">
              <CardContent className="p-0 h-full flex flex-col">
                <div className="pb-3">
                  <h3 className="[font-family:'Inter',Helvetica] font-bold text-[#d9d9d9] text-[22px] text-center tracking-[4.08px] leading-[normal]">
                    {skillCards[1].title}
                  </h3>
                </div>
                <div className="flex-1 flex items-center px-2">
                  <p className="[font-family:'Open_Sans',Helvetica] font-normal text-[#d9d9d9] text-sm text-center leading-[1.4]">
                    {skillCards[1].description}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
          {/* Second Row: 1 Centered Card */}
          <div className="flex w-full justify-center">
            <Card className="bg-[#010101] rounded-[5px] border border-solid border-[#28da43] w-full md:w-1/2 h-auto min-h-[180px] flex flex-col p-4">
              <CardContent className="p-0 h-full flex flex-col">
                <div className="pb-3">
                  <h3 className="[font-family:'Inter',Helvetica] font-bold text-[#d9d9d9] text-[22px] text-center tracking-[4.08px] leading-[normal]">
                    {skillCards[2].title}
                  </h3>
                </div>
                <div className="flex-1 flex items-center px-2">
                  <p className="[font-family:'Open_Sans',Helvetica] font-normal text-[#d9d9d9] text-sm text-center leading-[1.4]">
                    {skillCards[2].description}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMeSection;
