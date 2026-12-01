import { useState, useEffect } from "react"
import { custom_fetch } from "../../services/api"
import toast from "react-hot-toast"

export default function Notifications() {
   const [notifications, set_notifications] = useState<any[]>([])
   useEffect(()=> {
      const get_notifications = async ()=> {
         try {
            const data = await custom_fetch('dashboard/notification/today')
            set_notifications(data.formatted_notifications)
         } catch (err: any) {
            toast.error(err.message)
            console.log('Error getting notifications today: ', err)
         }
      }; get_notifications()
   }, [])

   return (
      <section className="surface-card flex max-h-80 w-full flex-col gap-3 overflow-hidden p-5">
         <h2 className="text-lg font-semibold text-(--text-primary)">Today&apos;s Notifications</h2>
         <div className="flex flex-col gap-2 overflow-y-auto pr-1">
            {notifications.length !== 0 ? notifications.map(notif => (
               <div key={notif.id} className="flex items-start justify-between gap-3 rounded-xl border border-(--border) bg-(--surface-2)/50 px-3 py-2.5">
                  <div className="min-w-0">
                     <p className="truncate text-sm font-medium text-(--text-primary)">{notif.subscription?.name}</p>
                     <p className="text-xs text-(--text-muted)">{notif.message}</p>
                  </div>
                  <p className="shrink-0 text-xs font-medium text-(--text-secondary) sm:text-sm">{notif.subscription?.currency === 'PHP' ? '₱' : '$'} {notif.subscription?.amount}</p>
               </div>
            )) : (
               <p className="py-6 text-center text-sm text-(--text-muted)">No notifications today.</p>
            )}
         </div>
      </section>
   )
}