import { KPISection } from '@/sections/kpi'

export default function Home() {
  return (
    <div className="grid grid-cols-2 h-full max-w-[1440px] mx-auto gap-8 p-4">
      <KPISection />
      <KPISection />
    </div>
  )
}
