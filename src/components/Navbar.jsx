import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-purple-200 h-16 flex justify-between items-center px-10 md:px-40 2xl:px-80 '>
        <div className="logo font-bold text-3xl text-fuchsia-950"><span className='text-purple-900'>&lt;</span>Pgen<span className='text-purple-900'>/&gt;</span>
</div>
      <div>
        <span className='hover:cursor-pointer transition-all ease-in hover:bg-purple-600 hover:scale-95 flex items-center justify-around px-2 py-1 gap-1 bg-purple-400 ring-white ring-1 rounded-full'>
          <img className=' w-10' src="src/assets/gh.svg" alt="gh" />
          <span className='font-semibold'>Github</span>
        </span>
      </div>
    </nav>
  )
}

export default Navbar
