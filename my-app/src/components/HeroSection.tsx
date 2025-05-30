import React from 'react';

type HeroSectionProps = {
  backgroundUrl: string;
  children: React.ReactNode;
};

const HeroSection: React.FC<HeroSectionProps> = ({ backgroundUrl, children }) => {
  return (
    <div
      className="h-screen bg-cover bg-center flex items-center justify-center text-white"
      style={{ backgroundImage: `url(${backgroundUrl})` }}
    >
      <div className="bg-black/60 p-8 rounded-xl text-center max-w-2xl">{children}</div>
    </div>
  );
};

export default HeroSection;