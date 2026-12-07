import Image from '@/components/common/image';
import Link from '@/components/common/link';
import { FaCode, FaPlay } from 'react-icons/fa';

const ProjectCard = ({ project }) => {
  const { name, description, tags, code, demo, image, imageAlt } = project;

  return (
    <div className="group relative flex h-full w-full flex-col items-center overflow-hidden rounded-lg border border-[#1a1443] bg-gradient-to-r from-[#281e57] to-[#201435] px-3 py-4 shadow-2xl transition-all duration-500 hover:scale-105">
      <div className="h-48 w-full shrink-0 overflow-hidden rounded-t-lg">
        <Image
          src={image}
          alt={imageAlt || `${name} project preview`}
          width={300}
          height={200}
          className="w-full h-full object-cover transform transition-all duration-500 group-hover:scale-110"
        />
      </div>
      <div className="flex w-full flex-1 flex-col items-center p-4 opacity-0 animate-fadeIn">
        <h3 className="flex h-14 w-full items-center justify-center text-center text-lg font-semibold text-[#EFF3F4] line-clamp-2">
          {name}
        </h3>
        <p className="h-[6.25rem] w-full text-center text-sm leading-5 text-[#EFF3F4] line-clamp-5">
          {description}
        </p>
        <div className="mt-2 flex min-h-16 w-full flex-wrap content-center justify-center gap-2 opacity-0 animate-slideUp">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="bg-gray-800 text-white text-xs px-2 py-1 rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-auto flex w-full items-center justify-around pt-4">
          {demo ? (
            <Link
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live demo for ${name}`}
              className="flex justify-center items-center w-8 h-8 rounded-full border-2 border-[#EFF3F4] text-[#EFF3F4] hover:bg-[#231d4b] hover:text-violet-600 hover:border-[#0F0C41] transition-transform transform hover:scale-125 duration-300"
            >
              <FaPlay />
            </Link>
          ) : (
            <span
              aria-label={`Live demo coming soon for ${name}`}
              title="Live demo coming soon"
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#EFF3F4] text-[#EFF3F4]"
            >
              <FaPlay />
            </span>
          )}
          {code && (
            <Link
              href={code}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source code for ${name}`}
              className="flex justify-center items-center w-8 h-8 rounded-full border-2 border-[#EFF3F4] text-[#EFF3F4] hover:bg-[#231d4b] hover:text-violet-600 hover:border-[#0F0C41] transition-transform transform hover:scale-125 duration-300"
            >
            <FaCode />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
