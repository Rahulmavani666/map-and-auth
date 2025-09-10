import Link from 'next/link'
import React from 'react'

function Navbar({session}:any) {

 if(!session ){
    console.log("No session found");
    
 }
  



  return (
    <nav className="p-4 bg-[#67C090] shadow flex justify-between items-center">
    <Link href="/" className="text-lg text-[#DDF4E7] font-bold">
        Musically
    </Link>

    {session ? (
      <div className="flex items-center gap-4">
        <img
          src={session.user?.image || ''}
          alt="User Avatar"
          className="w-10 h-10 rounded-full"
        />
        <p className="text-sm">Hello, {session.user?.name}</p>
        <form action="/api/auth/signout" method="post">
          <button
            type="submit"
            className="px-4 py-2 bg-rose-800 text-white rounded-lg"
          >
            Sign out
          </button>
        </form>
      </div>
    ) : (
      <form action="/api/auth/signin" method="post">
        <button
          type="submit"
          className="px-4 py-2 bg-[#26667F] text-white rounded-lg"
        >
          Sign in
        </button>
      </form>
    )}
  </nav>
  )
}

export default Navbar
