import { Activity } from '@/sections/activity'
import { BalanceSection } from '@/sections/balance'
import { Calendar } from '@/sections/calendar'
import { DataTable } from '@/sections/data-table'
import { KPISection } from '@/sections/kpi'
import { NewsFeed } from '@/sections/news-feed'
import { UserProfileSection } from '@/sections/profile'
import { QuickLinks } from '@/sections/quick-links'
import { ToDoList } from '@/sections/to-do-list'

export default function Home() {
  return (
    <div className="grid grid-cols-2 h-full max-w-[1440px] mx-auto gap-8 p-4">
      <KPISection />
      <Activity />
      <ToDoList />
      <NewsFeed />
      <Calendar />
      <QuickLinks />
      <DataTable />
      <BalanceSection />
      <UserProfileSection />
    </div>
  )
}
