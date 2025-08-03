import React from "react";

const SectionHeading = ({ children }) => {
  return (
    <div className="text-center my-8 text-black">
      <h3 className="text-3xl md:text-[38px]  font-bold mb-4">{children}</h3>
    </div>
  );
};

export default SectionHeading;
