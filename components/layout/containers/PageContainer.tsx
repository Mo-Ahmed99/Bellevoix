import React from "react";

function PageContainer({ children }: { children: React.ReactNode }) {
  return <div className="w-full flex flex-col gap-6 sm:gap-12 md:gap-16 lg:gap-20">{children}</div>;
}

export default PageContainer;
