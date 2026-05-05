'use client'

import { Header } from '@/components/header'
import { Sidebar } from '@/components/sidebar'
import { MobileNav } from '@/components/mobile-nav'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)

  return (
    <>
      <Header isSidebarCollapsed={isSidebarCollapsed} />
      <Sidebar isCollapsed={isSidebarCollapsed} setIsCollapsed={setIsSidebarCollapsed} />
      <MobileNav />
      <main className={cn(
        'transition-all duration-300 mt-20 min-h-screen',
        'bg-gradient-to-b from-slate-950 to-slate-900',
        'dark:from-slate-950 dark:to-slate-900',
        'light:from-white light:to-slate-50',
        'p-6 md:p-8',
        isSidebarCollapsed ? 'md:ml-20' : 'md:ml-64',
        'ml-0 pb-24 md:pb-8'
      )}>
        {children}
      </main>
    </>
  )
}
