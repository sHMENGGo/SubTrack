import { useState, useEffect } from "react"
import { custom_fetch } from "../../services/api"
import toast from "react-hot-toast"

export default function Renewals() {
   const [renewals, set_renewals] = useState<any[]>([])
   useEffect(()=> {
      const get_renewals = async ()=> {
         try {
            const data = await custom_fetch('dashboard/renewals')
            set_renewals(data.formatted_renewals)
         } catch (err: any) {
            toast.error(err.message)
            console.log('Error getting total budget: ', err)
         }
      }; get_renewals()
   }, [])

   return (
      <section className="surface-card flex max-h-80 flex-col gap-3 overflow-hidden p-5">
         <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-(--text-primary)">Upcoming Renewals</h2>
            <span className="text-xs text-(--text-muted)">Next 7 days</span>
         </div>
         <div className="flex flex-col gap-2 overflow-y-auto pr-1">
            {renewals.length !== 0 ? renewals.map(renewal => (
               <div key={renewal.id} className="flex items-center justify-between gap-3 rounded-xl border border-(--border) bg-(--surface-2)/50 px-3 py-2.5">
                  <div className="flex min-w-0 items-center gap-2">
                     <div className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: renewal.category?.color_hex || 'var(--fill-accent)' }} />
                     <p className="truncate text-sm font-medium text-(--text-primary)">{renewal.name}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 text-xs text-(--text-muted) sm:text-sm">
                     <span>{renewal.month} {renewal.day}</span>
                     <span className="font-medium text-(--text-secondary)">{renewal.currency === 'PHP' ? '₱' : '$'} {renewal.amount}</span>
                  </div>
               </div>
            )) : (
               <p className="py-6 text-center text-sm text-(--text-muted)">No upcoming renewals.</p>
            )}
         </div>
      </section>
   )
}