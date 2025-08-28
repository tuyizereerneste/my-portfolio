import React from "react";

const SkillsSection = () => {
  const skills = [
    { name: "HTML5", logo: "./html.png" },
    { name: "CSS3", logo: "./css.png" },
    { name: "JAVASCRIPT", logo: "/js.png" },
    { name: "REACT", logo: "/react.png" },
    { name: "FIGMA", logo: "/figma.png" },
    { name: "TYPESCRIPT", logo: "/typescript.png" },
    { name: "NODEJS", logo: "/node.png" },
    { name: "MySQL", logo: "mysql.png" },
    { name: "MONGODB", logo: "mongo.png" },
    { name: "GIT", logo: "git.png" },
  ];

  return (
    <section id="skills" className="w-full mt-[10px]">
      <div className="w-full bg-[#010101] p-4">
        <div className="w-full max-w-[229px] mx-auto bg-black border-[3px] border-solid border-[#28da43] text-center">
          <div className="font-extrabold text-white text-lg tracking-[0] leading-[normal] p-2">
            SKILLS
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-10 px-4">
          {skills.map((skill, index) => (
            <div
              key={`skill-${index}`}
              className="flex flex-col items-center justify-center p-2 bg-black rounded-lg"
            >
              <img
                src={skill.logo}
                alt={`${skill.name} logo`}
                className="w-12 h-12 mb-2"
              />
              <span className="font-bold text-white text-base">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;