"use client"
import { Form, GraduationCap, LayoutIcon, PersonStandingIcon, Settings, Table } from 'lucide-react'
import React from 'react'
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";
import Image from 'next/image'
import Link from 'next/link'


function SideNav() {

  const {user} = useKindeBrowserClient();

  const menuList=[{
    id:1,
    name:'Dashboard',
    icon:LayoutIcon,
    path:'/dashboard'
  },
{
  id:2,
  name:"Employee",
  icon:PersonStandingIcon,
  path:'/dashboard/employee'
},
{
  id:3,
  name:"Attendance",
  icon:Table,
  path:'/dashboard/attendance'
},
{
  id:4,
  name:"Settings",
  icon:Settings,
  path:'/dashboard/settings'
}
  ]

  return (
    <div className='border shadow-md h-screen'>
      <img src={'/logo.svg'} alt="Logo" className="w-24 h-8 mx-auto my-4" />

      <hr className='my-5'></hr>

      {menuList.map((menu,index) =>(
        <Link href={menu.path}>
        <h2 className='flex items-center gap-3 text-md p-4 text-slate-500 hover:bg-primary 
        hover:text-purple-500
        cursor-pointer
        rounded-lg
        '>
          <menu.icon/>
          {menu.name}
          
        </h2>
        </Link>
      ))}

      {/* <div className='flex gap-2 items-center bottom-5 fixed p-4'>
        <Image src={user?.picture} width={35}
        height={35}
        alt='user'
        className='rounded-full'/>
      </div> */}
      <div className='flex items-center flex-col my-4'>
        <h2 className='text-sm font-bold'>{user?.given_name} {user?.family_name}</h2>
        <h2 className='text-xs text-slate-400'> {user?.email}</h2>
      </div>

    </div>
  )
}

export default SideNav