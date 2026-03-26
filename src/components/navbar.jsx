import React from 'react'

const Navbar = () => {
  return (
    <header className="text-white-400 bg-teal-800 body-font">
  <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
    <a className="flex title-font font-medium items-center text-white mb-4 md:mb-0">
     
      <span className="ml-0 text-xl">eTask</span>
    </a>
    <nav className="md:mr-auto md:ml-4 md:py-1 md:pl-4 md:border-l md:border-gray-700	flex flex-wrap items-center text-base justify-center">
      <a className="mr-5 hover:text-white">Home</a>
      <a className="mr-5 hover:text-white">Tasks</a>
      
    </nav>
    
  </div>
</header>
  )
}

export default Navbar
