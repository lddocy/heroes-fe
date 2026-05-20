import { Outlet, NavLink } from 'react-router-dom'
import { Icon } from '@iconify/react'

const NAV_ITEMS = [
  { to: '/', label: '실시간', icon: 'mdi:baseball', activeIcon: 'mdi:baseball' },
  { to: '/ranking', label: '순위', icon: 'mdi:trophy-outline', activeIcon: 'mdi:trophy' },
  { to: '/stats', label: '기록', icon: 'mdi:chart-bar', activeIcon: 'mdi:chart-bar' },
  { to: '/schedule', label: '일정', icon: 'mdi:calendar-outline', activeIcon: 'mdi:calendar' },
  { to: '/fan', label: '팬허브', icon: 'mdi:heart-outline', activeIcon: 'mdi:heart' },
]

export default function Layout() {
  return (
    <div className="flex justify-center min-h-screen bg-gray-100">
      {/* 모바일 앱 컨테이너 */}
      <div className="relative w-full max-w-[430px] min-h-screen bg-white flex flex-col shadow-2xl">

        {/* 상단 헤더 */}
        <header className="flex items-center px-4 pt-12 pb-3 shrink-0" style={{ backgroundColor: '#570514' }}>
          <img src="/logo.svg" alt="HEROES" className="w-7 h-7 mr-2" />
          <span className="text-white font-bold text-xl tracking-widest">HEROES</span>
        </header>

        {/* 콘텐츠 영역 */}
        <main className="flex-1 overflow-y-auto pb-20">
          <Outlet />
        </main>

        {/* 하단 탭바 */}
        <nav className="fixed bottom-0 w-full max-w-[430px] bg-white border-t border-gray-200 flex z-50"
             style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
          {NAV_ITEMS.map(({ to, label, icon, activeIcon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className="flex-1"
            >
              {({ isActive }) => (
                <div className="flex flex-col items-center py-2 gap-0.5">
                  <Icon
                    icon={isActive ? activeIcon : icon}
                    className="text-2xl"
                    style={{ color: isActive ? '#570514' : '#9ca3af' }}
                  />
                  <span
                    className="text-[10px] font-medium"
                    style={{ color: isActive ? '#570514' : '#9ca3af' }}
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
