// The light/dark choice: a class on <html>, remembered between visits. index.html applies it
// before first paint using the same key. The choice is also kept in a cookie on .jessecui.com, so
// the other apps and the main site open in the same theme.
const KEY = 'attune:theme'

export const isDark = () => document.documentElement.classList.contains('dark')

export function setDark(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark)
  const theme = dark ? 'dark' : 'light'
  try { localStorage.setItem(KEY, theme) } catch { /* private mode: the choice lasts for this visit only */ }
  const domain = location.hostname.endsWith('jessecui.com') ? '; Domain=.jessecui.com' : ''
  document.cookie = `theme=${theme}; Path=/; Max-Age=31536000; SameSite=Lax${domain}`
}
