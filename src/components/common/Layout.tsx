import { Outlet, NavLink } from 'react-router-dom'
import { Icon } from '@iconify/react'
import { colors } from '../../lib/colors'

const NAV_ITEMS = [
  { to: '/',         label: '실시간', icon: 'mdi:baseball',        activeIcon: 'mdi:baseball'     },
  { to: '/ranking',  label: '순위',   icon: 'mdi:trophy-outline',   activeIcon: 'mdi:trophy'       },
  { to: '/stats',    label: '기록',   icon: 'mdi:chart-bar',        activeIcon: 'mdi:chart-bar'    },
  { to: '/schedule', label: '일정',   icon: 'mdi:calendar-outline', activeIcon: 'mdi:calendar'     },
  { to: '/fan',      label: '팬허브', icon: 'mdi:heart-outline',    activeIcon: 'mdi:heart'        },
]

export default function Layout() {
  return (
    <div
      className="flex justify-center min-h-screen"
      style={{ backgroundColor: colors.bg.surface }}
    >
      <div
        className="relative w-full max-w-[430px] min-h-screen flex flex-col shadow-2xl"
        style={{ backgroundColor: colors.bg.base }}
      >
        <header
          className="flex items-center justify-center px-4 pt-12 pb-3 shrink-0"
          style={{ backgroundColor: colors.bg.base }}
        >
          <img src="/team-logos/kiwoom.svg" alt="HEROES" className="h-14" />
        </header>

        <main className="flex-1 overflow-y-auto pb-20">
          <Outlet />
        </main>

        <nav
          className="fixed bottom-0 w-full max-w-[430px] flex z-50"
          style={{
            backgroundColor: colors.bg.base,
            borderTop: `1px solid ${colors.bg.border}`,
            paddingBottom: 'env(safe-area-inset-bottom)',
          }}
        >
          {NAV_ITEMS.map(({ to, label, icon, activeIcon }) => (
            <NavLink key={to} to={to} end={to === '/'} className="flex-1">
              {({ isActive }) => (
                <div className="flex flex-col items-center py-2 gap-0.5">
                  <Icon
                    icon={isActive ? activeIcon : icon}
                    className="text-2xl"
                    style={{ color: isActive ? colors.brand.mid : colors.text.muted }}
                  />
                  <span
                    className="text-[10px] font-medium"
                    style={{ color: isActive ? colors.brand.mid : colors.text.muted }}
                  >
                    {label}
                  </span>
                </div>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}
