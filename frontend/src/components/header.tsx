import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faRightFromBracket, faUser, faBell, faExclamation, faBars, faCircleCheck, faMagnifyingGlassChart, faClock, faXmark } from "@fortawesome/free-solid-svg-icons"
import { NavLink, useLocation, useNavigate } from "react-router"
import { createPortal } from "react-dom"
import { custom_fetch } from "../services/api"
import { useState, useEffect } from "react"
import toast from "react-hot-toast"

type Popup = '' | 'menu' | 'notif' | 'logout'

export default function Header() {
   const navigate = useNavigate()
   const location = useLocation()
   const [show_popup, set_show_popup] = useState<Popup>('')

   const [loading, set_loading] = useState(false)
   const logout = async (e: React.MouseEvent) => {
      e.preventDefault()
      set_loading(true)
      try {
         const data = await custom_fetch('logout')
         navigate('/login')
         toast.success(data.message)
      } catch (err: any) {
         toast.error(err.message)
         console.log('Error logout: ', err)
      } finally {
         set_loading(false)
      }
   }

   const type_color: Record<string, string> = {
      ONE_WEEK_BEFORE: 'text-(--fill-accent)',
      THREE_DAYS_BEFORE: 'text-(--fill-safe)',
      ONE_DAY_BEFORE: 'text-(--fill-warning)',
      DUE_TODAY: 'text-(--fill-danger)',
   }
   const notif_icon: Record<string, any> = {
      ONE_WEEK_BEFORE: faCircleCheck,
      THREE_DAYS_BEFORE: faBell,
      ONE_DAY_BEFORE: faClock,
      DUE_TODAY: faExclamation,
   }

   const [notif_count, set_notif_count] = useState(0)
   const [notifications, set_notifications] = useState<any[]>([])
   const get_notifications = async () => {
      try {
         const data = await custom_fetch('notification')
         set_notifications(data.formatted_notifications || [])
         set_notif_count(data.notif_count || 0)
      } catch (err: any) {
         toast.error(err.message)
         console.log('Error getting notifications: ', err)
      }
   }

   useEffect(() => {
      get_notifications()
   }, [location.pathname])

   useEffect(() => {
      set_show_popup('')
   }, [location.pathname])

   const [marking_all, set_marking_all] = useState(false)
   const mark_all = async () => {
      set_marking_all(true)
      try {
         const data = await custom_fetch('notification/mark_all_as_read', { method: 'PUT' })
         await get_notifications()
         console.log(data.message)
      } catch (err: any) {
         toast.error(err.message)
         console.log('Error marking all notifications as read: ', err)
      } finally {
         set_marking_all(false)
      }
   }

   const nav_items = [
      { to: '/dashboard', label: 'Dashboard' },
      { to: '/subscription', label: 'Subscriptions' },
      { to: '/category', label: 'Categories' },
      { to: '/budget', label: 'Budget' },
      { to: '/history', label: 'History' },
   ]

   const nav_link_class = ({ isActive }: { isActive: boolean }) =>
      `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive ? 'bg-(--surface-2) text-(--text-primary)' : 'text-(--text-secondary) hover:bg-(--surface-2)/70 hover:text-(--text-primary)'}`

   return (
      <header className="sticky top-0 z-40 border-b border-(--border) bg-(--page-bg)/85 backdrop-blur-xl">
         <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 rounded-lg text-left">
               <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-(--fill-accent)/15 text-(--fill-accent)">
                  <FontAwesomeIcon icon={faMagnifyingGlassChart} />
               </span>
               <div className="leading-tight">
                  <p className="text-base font-bold tracking-tight text-(--text-primary) sm:text-lg">$ubTrack</p>
                  <p className="hidden text-xs text-(--text-muted) sm:block">Subscription tracker</p>
               </div>
            </button>

            <nav className="hidden items-center gap-1 md:flex">
               {nav_items.map((item) => (
                  <NavLink key={item.to} to={item.to} className={nav_link_class}>
                     {item.label}
                  </NavLink>
               ))}
            </nav>

            <div className="flex items-center gap-2">
               <button
                  onClick={() => navigate('/profile')}
                  className="hidden h-10 w-10 items-center justify-center rounded-xl border border-(--border) bg-(--surface-1) text-(--text-secondary) transition hover:text-(--text-primary) sm:inline-flex"
                  aria-label="Profile"
               >
                  <FontAwesomeIcon icon={faUser} />
               </button>

               <div className="relative">
                  <button
                     onClick={() => set_show_popup(prev => prev === 'notif' ? '' : 'notif')}
                     className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-(--border) bg-(--surface-1) text-(--text-secondary) transition hover:text-(--text-primary)"
                     aria-label="Notifications"
                  >
                     <FontAwesomeIcon icon={faBell} />
                  </button>
                  {notif_count > 0 && (
                     <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-(--fill-danger) px-1.5 py-0.5 text-center text-[10px] font-bold leading-none text-white">
                        {notif_count > 99 ? '99+' : notif_count}
                     </span>
                  )}
               </div>

               <button
                  onClick={() => set_show_popup(prev => prev === 'logout' ? '' : 'logout')}
                  className="hidden h-10 w-10 items-center justify-center rounded-xl border border-(--border) bg-(--surface-1) text-(--text-secondary) transition hover:text-(--fill-danger) sm:inline-flex"
                  aria-label="Logout"
               >
                  <FontAwesomeIcon icon={faRightFromBracket} />
               </button>

               <button
                  onClick={() => set_show_popup(prev => prev === 'menu' ? '' : 'menu')}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-(--border) bg-(--surface-1) text-(--text-secondary) transition hover:text-(--text-primary) md:hidden"
                  aria-label="Menu"
               >
                  <FontAwesomeIcon icon={show_popup === 'menu' ? faXmark : faBars} />
               </button>
            </div>
         </div>

         {show_popup === 'menu' && (
            <div className="border-t border-(--border) bg-(--page-bg)/95 px-4 py-3 md:hidden sm:px-6">
               <nav className="flex flex-col gap-1">
                  {nav_items.map((item) => (
                     <NavLink key={item.to} to={item.to} className={nav_link_class}>
                        {item.label}
                     </NavLink>
                  ))}
                  <div className="mt-2 grid grid-cols-2 gap-2 border-t border-(--border) pt-3">
                     <button onClick={() => navigate('/profile')} className="rounded-lg border border-(--border) bg-(--surface-1) px-3 py-2 text-sm text-(--text-secondary)">
                        <FontAwesomeIcon icon={faUser} className="mr-2" />Profile
                     </button>
                     <button onClick={() => set_show_popup('logout')} className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                        <FontAwesomeIcon icon={faRightFromBracket} className="mr-2" />Logout
                     </button>
                  </div>
               </nav>
            </div>
         )}

         {show_popup === 'logout' && createPortal(
            <div onClick={() => set_show_popup('')} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
               <div onClick={(e) => e.stopPropagation()} className="surface-card w-full max-w-sm p-6">
                  <h2 className="text-lg font-semibold text-(--text-primary)">Log out?</h2>
                  <p className="mt-1 text-sm text-(--text-muted)">You can sign back in anytime.</p>
                  <div className="mt-5 flex justify-end gap-3">
                     <button onClick={() => set_show_popup('')} className="rounded-lg border border-(--border) bg-(--surface-2) px-4 py-2 text-sm text-(--text-secondary) hover:text-(--text-primary)">Cancel</button>
                     <button onClick={logout} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500">{loading ? 'Logging out...' : 'Logout'}</button>
                  </div>
               </div>
            </div>,
            document.body
         )}

         {show_popup === 'notif' && (
            <>
               <div className="fixed inset-0 z-40" onClick={() => set_show_popup('')} />
               <section className="surface-card absolute right-4 top-[calc(100%+0.5rem)] z-50 flex max-h-[70vh] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden">
                  <div className="flex items-center justify-between border-b border-(--border) px-4 py-3">
                     <div>
                        <h2 className="text-base font-semibold text-(--text-primary)">Notifications</h2>
                        <p className="text-xs text-(--text-muted)">Stay on top of renewals</p>
                     </div>
                     <button onClick={mark_all} className="text-xs font-medium text-(--fill-accent) hover:text-blue-400">
                        {marking_all ? 'Marking...' : 'Mark all read'}
                     </button>
                  </div>
                  <div className="overflow-y-auto">
                     {notifications.length !== 0 ? notifications.map((notif, idx) => (
                        <div key={notif.notify_at || idx} className={`${notif.is_read ? 'opacity-60' : 'opacity-100'} flex items-start justify-between gap-3 border-b border-(--border) px-4 py-3 last:border-b-0`}>
                           <div className="flex min-w-0 gap-3">
                              <span className={`mt-0.5 ${type_color[notif.type] || 'text-(--text-muted)'}`}>
                                 <FontAwesomeIcon icon={notif_icon[notif.type] || faBell} />
                              </span>
                              <div className="min-w-0">
                                 <p className="truncate text-sm font-semibold text-(--text-primary)">{notif.subscription?.name}</p>
                                 <p className="text-xs text-(--text-muted)">{notif.message}</p>
                              </div>
                           </div>
                           <div className="shrink-0 text-right">
                              <p className="text-xs font-medium text-(--text-primary)">{notif.subscription?.currency === 'PHP' ? '₱' : '$'} {notif.amount}</p>
                              <p className="text-xs text-(--text-muted)">{notif.month} {notif.day}</p>
                           </div>
                        </div>
                     )) : (
                        <div className="px-4 py-10 text-center text-sm text-(--text-muted)">No notifications.</div>
                     )}
                  </div>
               </section>
            </>
         )}
      </header>
   )
}