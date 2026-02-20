"use client"
import React from 'react'
import { useTheme } from 'next-themes'
import { useEffect } from 'react'

function Dashboard() {
    const { setTheme } = useTheme('light')

  useEffect(() => {
    setTheme('light')
  },[])



  return (
    <div> Dashboard page</div>
    
  )
}

export default Dashboard