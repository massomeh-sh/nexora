import type { FeedBackType } from "@/types/aboutUs";
import { BiSolidQuoteAltLeft } from "react-icons/bi";

interface FeedBackProps {
  feedBack: FeedBackType;
}

function FeedBack({ feedBack }: FeedBackProps) {
  return (
    <div className="flex flex-col gap-5 max-md:gap-2">
      <BiSolidQuoteAltLeft
        size={50}
        className="text-primary-blue max-md:rotate-45 max-md:-mt-4 max-md:-mr-4"
      />
      <p className="border-b border-light-gray pb-2 text-dark-gray max-lg:text-sm">
        {feedBack.feedback}
      </p>
      <div className="flex items-center gap-5 max-lg:mt-2">
        <div className="w-15 h-15">
          <img
            src={feedBack.image}
            alt={feedBack.name}
            className="w-full h-full object-cover rounded-full border border-light-gray"
          />
        </div>
        <p className="text-darkest-gray font-semibold max-lg:text-sm">
          {feedBack.name}
        </p>
      </div>
    </div>
  );
}

export default FeedBack;
