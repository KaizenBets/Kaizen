export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Enhanced Refractal spheres background */}
      <div className="refractal-bg">
        <div className="sphere"></div>
        <div className="sphere"></div>
        <div className="sphere"></div>
        <div className="sphere"></div>
        <div className="sphere"></div>
        <div className="sphere"></div>
      </div>
      
      {/* Fractal overlay */}
      <div className="fractal-overlay"></div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen">
        {/* Top Spherical Menu Bar - Absolutely positioned */}
        <div className="absolute left-1/2 transform -translate-x-1/2 z-20" style={{top: '6vh'}}>
          <div className="spherical-menu px-8 py-4">
            <div className="flex items-center gap-4 title-small text-white">
              <span className="gradient-sync font-semibold">OPEN ALPHA</span>
              <span className="text-gray-400">|</span>
              <span className="text-mono font-bold">152D 10H</span>
            </div>
          </div>
        </div>

        {/* Top Large Text - BET ON IT */}
        <div className="absolute top-25 left-0 right-0 flex items-start justify-center pt-[2vh] px-4 overflow-hidden">
          <h1 className="title-massive gradient-bet-on-it text-center leading-none whitespace-nowrap" style={{fontSize: 'clamp(4rem, 15vh, 20rem)'}}>
            BET ON IT
          </h1>
        </div>

        {/* Center Text - STOP QUITTING THE GYM - Fixed to center of viewport */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="text-center">
            <h2 className="title-large text-white leading-tight" style={{fontSize: 'clamp(2rem, 8vh, 12rem)'}}>
              STOP
            </h2>
            <h2 className="title-large gradient-quitting leading-tight" style={{fontSize: 'clamp(2rem, 8vh, 12rem)'}}>
              QUITTING
            </h2>
            <h2 className="title-large text-white leading-tight" style={{fontSize: 'clamp(2rem, 8vh, 12rem)'}}>
              THE GYM
            </h2>
          </div>
        </div>

        {/* Bottom Large Text - INSTEAD */}
        <div className="absolute bottom-25 left-0 right-0 flex items-end justify-center pb-[2vh] px-4 overflow-hidden">
          <h1 className="title-massive gradient-instead text-center leading-none whitespace-nowrap" style={{fontSize: 'clamp(4rem, 15vh, 20rem)'}}>
            INSTEAD
          </h1>
        </div>

        {/* Bottom Navigation Bar - Absolutely positioned */}
        <div className="absolute left-1/2 transform -translate-x-1/2 z-20" style={{bottom: '6vh'}}>
          <div className="spherical-menu px-8 py-4">
            <nav className="flex items-center gap-6 title-small text-white">
              <a href="#" className="hover:gradient-sync transition-all duration-200">
                CAREERS
              </a>
              <span className="text-gray-400">|</span>
              <a href="#" className="hover:gradient-sync transition-all duration-200">
                CONTACT
              </a>
              <span className="text-gray-400">|</span>
              <a href="#" className="hover:gradient-sync transition-all duration-200">
                PRESS
              </a>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
