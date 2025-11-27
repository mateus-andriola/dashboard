'use client'
import {
  BookUser,
  Calendar1,
  ChartColumnDecreasing,
  DollarSign,
  FlagTriangleRight,
  Link,
  ListTodo,
  MessageSquareText,
  Newspaper,
  NotebookTabs,
  Sheet,
  User,
} from 'lucide-react'

import { Section } from '@/components/section'
import { SectionWrapper } from '@/components/section-wrapper'
import { VerifyProfileProvider } from '@/hooks'
import { SectionControllerProvider } from '@/hooks/use-section-controller'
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

const data = [
  { icon: FlagTriangleRight, id: 'KPISection' },
  { icon: ChartColumnDecreasing, id: 'Activity' },
  { icon: ListTodo, id: 'ToDoList' },
  { icon: Newspaper, id: 'NewsFeed' },
  { icon: Calendar1, id: 'Calendar' },
  { icon: Link, id: 'QuickLinks' },
  { icon: Sheet, id: 'DataTable' },
  { icon: DollarSign, id: 'BalanceSection' },
  { icon: User, id: 'UserProfileSection' },
  { icon: MessageSquareText, id: 'ChatSection' },
  { icon: BookUser, id: 'SelectedUserSection' },
  { icon: NotebookTabs, id: 'UserList' },
]

export default function Home() {
  return (
    <div className="grid grid-cols-2 h-full max-w-[1440px] mx-auto gap-8 p-4">
      <VerifyProfileProvider>
        <SectionControllerProvider sections={data}>
          <SectionWrapper />
          <Section id="KPISection">
            <KPISection />
          </Section>
          <Section id="Activity">
            <Activity />
          </Section>
          <Section id="ToDoList">
            <ToDoList />
          </Section>
          <Section id="NewsFeed">
            <NewsFeed />
          </Section>
          <Section id="Calendar">
            <Calendar />
          </Section>
          <Section id="QuickLinks">
            <QuickLinks />
          </Section>
          <Section id="DataTable">
            <DataTable />
          </Section>
          <Section id="BalanceSection">
            <BalanceSection />
          </Section>
          <Section id="UserProfileSection">
            <UserProfileSection />
          </Section>
          <Section id="ChatSection">
            <ChatSection />
          </Section>
          <Section id="SelectedUserSection">
            <SelectedUserSection />
          </Section>
          <Section id="UserList">
            <UserList />
          </Section>
        </SectionControllerProvider>
      </VerifyProfileProvider>
    </div>
  )
}
