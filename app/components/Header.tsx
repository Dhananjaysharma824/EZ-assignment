'use client';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg sm:text-xl">EZ</span>
            </div>
            <span className="text-lg sm:text-xl font-bold text-gray-800">EZ Labs</span>
          </div>
          <div className="flex items-center space-x-4 sm:space-x-6">
            <a href="#home" className="text-sm sm:text-base text-gray-700 hover:text-blue-600 transition-colors font-medium">Home</a>
            <a href="#contact" className="text-sm sm:text-base text-gray-700 hover:text-blue-600 transition-colors font-medium">Contact</a>
          </div>
        </div>
      </nav>
    </header>
  );
}

