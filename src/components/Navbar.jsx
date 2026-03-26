export default function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-20 h-14 border-b border-gray-200 bg-white">
      <div className="h-full px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="font-bold text-lg text-teal-600">gogaga</div>
          <button
            type="button"
            className="h-8 w-8 flex items-center justify-center text-gray-600 hover:text-gray-900"
            aria-label="Open menu"
          >
            
            <i class="fa-solid fa-bars"></i>
          </button>
        </div>

        <div className="flex items-center gap-4 text-gray-600">
          <button
            type="button"
            className="relative h-6 w-6 flex items-center justify-center text-gray-600 hover:text-gray-900"
            aria-label="Messages"
          >
           <i class="fa-solid fa-message"></i>
            <span className="absolute -top-1 -right-1 rounded-full bg-teal-500 text-white text-[10px] w-5 h-5 flex items-center justify-center font-semibold">
              3
            </span>
          </button>

          <button
            type="button"
            className="relative h-6 w-6 flex items-center justify-center text-gray-600 hover:text-gray-900"
            aria-label="Notifications"
          >
            <i class="fa-solid fa-bell"></i>
             
            <span className="absolute -top-1 -right-1 rounded-full bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center font-semibold">
              9
            </span>
          </button>

          <div className="flex items-center gap-2 pl-4 border-l border-gray-200">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-sm font-semibold">
              SC
            </div>
            <div className="text-sm text-gray-700 font-medium">Siri Chandana</div>
          </div>
        </div>
      </div>
    </header>
  )
}

