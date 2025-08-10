import { VerifyProfileProvider } from '@/hooks'
import { Activity } from '@/sections/activity'
import { BalanceSection } from '@/sections/balance'
import { Calendar } from '@/sections/calendar'
import { ChatSection } from '@/sections/chat'
import { DataTable } from '@/sections/data-table'
import { KPISection } from '@/sections/kpi'
import { NewsFeed } from '@/sections/news-feed'
import { UserProfileSection } from '@/sections/profile'
import { QuickLinks } from '@/sections/quick-links'
import { SelectedUserSection } from '@/sections/selected-user'
import { ToDoList } from '@/sections/to-do-list'
import { UserList } from '@/sections/user-list'

export default function Home() {
  return (
    <div className="grid grid-cols-2 h-full max-w-[1440px] mx-auto gap-8 p-4">
      <VerifyProfileProvider>
        <KPISection />
        <Activity />
        <ToDoList />
        <NewsFeed />
        <Calendar />
        <QuickLinks />
        <DataTable />
        <BalanceSection />
        <UserProfileSection />
        <ChatSection />
        <SelectedUserSection />
        <UserList />
      </VerifyProfileProvider>
    </div>
  )
}
