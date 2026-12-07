// @flow strict
import Image from "@/components/common/image";
import React from 'react';
import Marquee from "react-fast-marquee";

function Accomplishments() {
  return (
    <div id="accomplishments" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <Image
        src="/section.svg"
        alt=""
        width={1572}
        height={795}
        className="absolute top-0 -z-10"
      />
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
            Accomplishments
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="py-8">
        <div className="w-full overflow-hidden">
          <Marquee
            gradient={false}
            speed={100}
            pauseOnHover={true}
            pauseOnClick={true}
            direction="left"
          >
            <div className="flex space-x-8 mr-2 ml-2">
              <div className="p-5 bg-[#1a1443] rounded-lg shadow-lg h-60 w-96">
                <h3 className="text-lg font-semibold text-[#16f2b3]">Competitive Programming</h3>
                <p className="text-base sm:text-xl mb-2">
                  Solved 400+ Leetcode and 150+ Codeforces challenges.
                </p>
                <p className="text-base">
                  Achieved 1027 rating on CODEFORCES and 1600+ on Leetcode, highlighting strong proficiency in algorithms.
                </p>
              </div>

              <div className="p-5 bg-[#1a1443] rounded-lg shadow-lg h-60 w-96">
                <h3 className="text-lg font-semibold text-[#16f2b3]">Hackathon</h3>
                <p className="text-base sm:text-xl mb-2">
                   Successfully qualified the Coding and MCQ rounds of the Adobe University
Hackathon organized by Adobe.
                </p>
                <p className="text-base">
                  Demonstrated strong problem-solving and coding skills to secure a place in the hackathon.
                </p>
              </div>
            </div>

            {/* Add empty space for gap */}
            <div className="flex space-x-8 w-60"></div>

          </Marquee>
        </div>
      </div>
    </div>
  );
}

export default Accomplishments;
