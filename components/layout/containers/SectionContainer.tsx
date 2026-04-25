import React from "react";

function SectionContainer({
  backgroundColor,
  children,
  extraClassName,
}: {
  backgroundColor: string;
  extraClassName?: string;
  children: React.ReactNode;
}) {
  const className = `w-full flex flex-col items-center bg-${backgroundColor}`;
  return (
    <div className={className}>
      <div className={`max-w-[1440px] w-full flex flex-col items-center gap-4 sm:gap-6 md:gap-8 lg:gap-10 px-2 sm:px-4 py-6 ${extraClassName}`}>
        {children}
      </div>
    </div>
  );
}

export default SectionContainer;
