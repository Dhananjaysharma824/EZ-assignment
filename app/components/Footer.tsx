'use client';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">EZ</span>
            </div>
            <span className="text-xl font-bold">EZ Labs</span>
          </div>
          <p className="text-gray-400 text-sm sm:text-base">
            © {new Date().getFullYear()} EZ Labs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

