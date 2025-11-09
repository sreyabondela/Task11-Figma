import React from "react";
import Google from "./assets/google.svg";
import YouTube from "./assets/youtube.svg";
import Apple from "./assets/apple.svg";

export default function Experience() {
  return (
    <section className="bg-black">
      <div className="max-w-[1440px] lg:px-20 px-4 py-[60px] mx-auto w-full space-y-5">
        
        {/* Heading */}
        <h2 className="inline-flex justify-center items-center gap-4 w-full my-5 text-white">
          <span className="text-[48px] leading-[56px] tracking-[-0.02em] font-normal font-[Sora]">My</span>
          <span className="text-[48px] leading-[56px] tracking-[-0.02em] font-extrabold font-[Sora]">Experience</span>
        </h2>

        {/* Experience List */}
        <div className="grid grid-cols-1 lg:gap-8 gap-5 lg:py-10 lg:px-6 justify-items-center">
          
          {/* Google */}
          <div className="hover:bg-zinc-800 transition-colors w-full max-w-[1168px] space-y-7 rounded-[10px] min-h-[192px] py-[30px] px-6 border border-zinc-500">
            <div className="flex max-md:flex-col gap-[30px] items-center justify-between">
              <div className="flex items-center gap-[30px]">
                <img src={Google} alt="Google" className="w-8 h-8" />
                <h3 className="lg:text-[24px] text-[18px] font-semibold text-white">
                  Lead Software Engineer at Google
                </h3>
              </div>
              <span className="text-[16px] font-semibold text-zinc-300">
                Nov 2019 - Present
              </span>
            </div>
            <p className="text-[16px] text-zinc-300">
              As a Senior Software Engineer at Google, I played a pivotal role in developing innovative solutions for Google's core search
              algorithms. Collaborating with a dynamic team of engineers, I contributed to the enhancement of search accuracy and efficiency,
              optimizing user experiences for millions of users worldwide.
            </p>
          </div>

          {/* YouTube */}
          <div className="hover:bg-zinc-800 transition-colors w-full max-w-[1168px] space-y-7 rounded-[10px] min-h-[192px] py-[30px] px-6 border border-zinc-500">
            <div className="flex max-md:flex-col gap-[30px] items-center justify-between">
              <div className="flex items-center gap-[30px]">
                <img src={YouTube} alt="YouTube" className="w-8 h-8" />
                <h3 className="lg:text-[24px] text-[18px] font-semibold text-white">
                  Software Engineer at YouTube
                </h3>
              </div>
              <span className="text-[16px] font-semibold text-zinc-300">
                Nov 2019 - Present
              </span>
            </div>
            <p className="text-[16px] text-zinc-300">
              At Youtube, I served as a Software Engineer, focusing on the design and implementation of backend systems for the social media
              giant's dynamic platform. Working on projects that involved large-scale data processing and user engagement features, I leveraged
              my expertise to ensure seamless functionality and scalability.
            </p>
          </div>

          {/* Apple */}
          <div className="hover:bg-zinc-800 transition-colors w-full max-w-[1168px] space-y-7 rounded-[10px] min-h-[192px] py-[30px] px-6 border border-zinc-500">
            <div className="flex max-md:flex-col gap-[30px] items-center justify-between">
              <div className="flex items-center gap-[30px]">
                <img src={Apple} alt="Apple" className="w-8 h-8" />
                <h3 className="lg:text-[24px] text-[18px] font-semibold text-white">
                  Junior Software Engineer at Apple
                </h3>
              </div>
              <span className="text-[16px] font-semibold text-zinc-300">
                Jan 2016 - Dec 2017
              </span>
            </div>
            <p className="text-[16px] text-zinc-300">
              During my tenure at Apple, I held the role of Software Architect, where I played a key role in shaping the architecture of
              mission-critical software projects. Responsible for designing scalable and efficient systems, I provided technical leadership to
              a cross-functional team.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}