"use client";

import { ShowMoreProps } from "@types";
import { CustomButton } from "@components";

interface ShowMoreWithCallbackProps extends ShowMoreProps {
  onShowMore: () => void;
}

const ShowMore = ({ pageNumber, isNext, onShowMore }: ShowMoreWithCallbackProps) => {
  const handleNavigation = () => {
    onShowMore();
  };

  return (
    <div className="w-full gap-5 mt-10 flex-center">
      {!isNext && (
        <CustomButton
          btnType="button"
          title="Show More"
          containerStyles="bg-primary-blue rounded-full text-white"
          handleClick={handleNavigation}
        />
      )}
    </div>
  );
};

export default ShowMore;
