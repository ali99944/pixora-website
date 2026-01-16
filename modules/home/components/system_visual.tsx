import Image from 'next/image';

export const SystemVisual = () => (
  <div className="relative w-full max-w-6xl mx-auto mt-16">
    {/* 
      Wrapper Container: 
      - Maintains the clean border/radius look
      - Enforces the aspect ratio so the page doesn't jump while loading
    */}
    <div className="relative aspect-video md:aspect-[2.1/1] w-full  select-none">
      <Image
        src="/images/hero-visual.png" 
        alt="Pixora System Architecture"
        fill
        className="object-cover"
        priority
      />
      
      {/* Optional: Overlay a subtle inner border for depth */}
      <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
    </div>
  </div>
);