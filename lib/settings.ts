import fs from 'fs/promises'
import path from 'path'

const settingsPath = path.join(process.cwd(), 'content', 'settings.json')

export interface SiteSettings {
  fontFamily?: string
  bodyFontSize?: string
  primaryColor?: string
  secondaryColor?: string
  accentColor?: string
  textColor?: string
  bgColor?: string
  lightBg?: string
  borderColor?: string
  navTextColor?: string
}

const defaultSettings: SiteSettings = {
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
  bodyFontSize: '1rem',
  primaryColor: '#4a5568',
  secondaryColor: '#718096',
  accentColor: '#ed8936',
  textColor: '#2d3748',
  bgColor: '#ffffff',
  lightBg: '#f7fafc',
  borderColor: '#e2e8f0',
  navTextColor: '#ffffff',
}

export async function getSettings(): Promise<SiteSettings> {
  try {
    const fileContents = await fs.readFile(settingsPath, 'utf8')
    const settings = JSON.parse(fileContents)
    return { ...defaultSettings, ...settings }
  } catch (error) {
    // If settings file doesn't exist, return defaults
    return defaultSettings
  }
}

export async function saveSettings(settings: SiteSettings): Promise<void> {
  const contentDir = path.dirname(settingsPath)
  await fs.mkdir(contentDir, { recursive: true })
  await fs.writeFile(settingsPath, JSON.stringify(settings, null, 2), 'utf8')
}
