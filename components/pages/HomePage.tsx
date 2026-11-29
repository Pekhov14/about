import {FirstScreen} from '@/components/layout/FirstScreen'
import {About} from '@/components/layout/About'
import {UsedTools} from '@/components/layout/UsedTools'
import {Contacts} from '@/components/layout/Contacts'

export function HomePage() {
  return (
    <main>
      <FirstScreen />
      <About />
      <UsedTools />
      <Contacts />
    </main>
  )
}
