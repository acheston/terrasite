import { redirect } from 'next/navigation'
import { verifySession } from '@/lib/auth'
import { getSettings } from '@/lib/settings'
import SettingsEditor from '@/components/SettingsEditor'

export default async function SettingsPage() {
  const isAuthenticated = await verifySession()

  if (!isAuthenticated) {
    redirect('/admin/login')
  }

  const settings = await getSettings()

  return (
    <div className="admin-container">
      <SettingsEditor initialSettings={settings} />
    </div>
  )
}
