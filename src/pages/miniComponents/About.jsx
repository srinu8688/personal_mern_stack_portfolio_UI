import React, { useEffect, useState } from "react";
import axios from "axios";
const About = () => {
  const [user, setUser] = useState({});
  //i need to keep this id in .env file and use it here but for now i will keep it here
  const userId = "692308f602e21630a540a740";
  console.log(user);
  useEffect(() => {
    const getMyProfile = async () => {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/v1/user/portfolio/${import.meta.env.VITE_USER_ID}`,
      );
      setUser(data.user);
    };
    getMyProfile();
  }, []);
  console.log(user);
  return (
    <div className="w-full flex flex-col overflow-x-hidden">
      <div className="relative">
        <h1
          className="flex gap-4 items-center text-[2rem] sm:text-[2.75rem] 
          md:text-[3rem] lg:text-[3.8rem] leading-[56px] md:leading-[67px] 
          lg:leading-[90px] tracking-[15px] mx-auto w-fit font-extrabold about-h1"
          style={{
            background: "hsl(222.2 84% 4.9%)",
          }}
        >
          ABOUT <span className="text-tubeLight-effect font-extrabold">ME</span>
        </h1>
        <span className="absolute w-full h-1 top-7 sm:top-7 md:top-8 lg:top-11 z-[-1] bg-slate-200"></span>
      </div>
      <div className="text-center">
        <p className="uppercase text-xl text-slate-400">
          Allow me to introduce myself.
        </p>
      </div>
      <div>
        <div className="grid md:grid-cols-2 my-8 sm:my-20 gap-14">
          <div className="flex justify-center items-center">
            <img
              src={user?.avatar?.url}
              alt="avatar"
              className="bg-white p-2 sm:p-4 rotate-[25deg] h-[240px] sm:h-[340px] md:h-[350px] lg:h-[450px]"
            />
          </div>
          <div className="flex justify-center flex-col tracking-[1px] text-xl gap-5">
            <p>
              I am a dedicated and versatile Software Developer from Kadapa,
              Andhra Pradesh, with a strong foundation in both electronics and
              computer science. My journey in technology began with a Diploma in
              Electronics and Communication Engineering from Kuppam, where I
              graduated with distinction (90%), fueling my interest in complex
              systems. I further pursued a B.Tech in ECE from Sri Venkateswara
              Engineering College, Tirupati (JNTUA), achieving an 80% aggregate.
              Parallel to my degree, I proactively mastered Full Stack Web
              Development and Data Structures & Algorithms, building a unique
              skill set that bridges hardware understanding with modern software
              engineering. Currently, I am applying my expertise as a Software
              Developer at PayHuddle, a product-based company in the fintech
              space. Here, I work on a critical Card Personalization Validation
              Tool within the payment domain. My role involves deep engagement
              with EMV standards to ensure seamless and secure interoperability
              between payment terminals and cards, enhancing my specialization
              in this niche area.
            </p>
            <p>
              When I'm not coding, I enjoy exploring new destinations through
              travel and experimenting with flavors in the kitchen, as I find
              both cooking and travelling to be great sources of creativity and
              relaxation. I am passionate about building efficient, scalable
              solutions and am constantly eager to take on new challenges that
              push the boundaries of technology.
            </p>
          </div>
        </div>
        <p className="tracking-[1px] text-xl">
          My dedication and perseverance in timely delivery of work are integral
          to me. I maintain the courage to face any challenges for extended
          periods.
        </p>
      </div>
    </div>
  );
};

export default About;
