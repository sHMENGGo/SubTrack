import { useEffect, useState } from "react"
import { custom_fetch } from "../services/api"
import toast from "react-hot-toast"


export default function History() {
   // Get categories
   const [categories, set_categories] = useState<any[]>([])
   useEffect(()=> {
      const get_category = async ()=> {
         try {
            const data = await custom_fetch('category')
            set_categories(data.categories)
         } catch (err: any) {
            toast.error(err.message)
            console.error('Retrieving categories failed', err) 
         }
      }
      get_category()
   }, [])

   // Get history
   const [formatted_histories, set_formatted_histories] = useState<any[]>([])
   const [month_amount, set_month_amount] = useState<any>([])
   const [year_amount, set_year_amount] = useState<any>([])
   const [filter_category, set_filter_category] = useState<number | string>("")
   const [filter_days, set_filter_days] = useState("30")
   useEffect(()=> {
      const get_history = async ()=> {
         try {
            const data = await custom_fetch('history', {
               method: 'POST',
               body: JSON.stringify({ filter_category, filter_days })
            })
            set_formatted_histories(data.formatted_histories)
            set_month_amount(data.month_amount)
            set_year_amount(data.year_amount)
         } catch (err: any) {
            toast.error(err.message) 
            console.error('Retrieving history failed', err) 
         }
      }
      get_history()
   }, [filter_category, filter_days])

   return (
      <div className="flex w-full flex-col gap-6">
         <section className="space-y-1">
            <p className="text-sm font-medium text-(--fill-accent)">Records</p>
            <h1 className="page-title">Payment History</h1>
            <p className="text-sm text-(--text-muted)">Review past payments and filter by date or category.</p>
         </section>

         <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="surface-card p-5">
               <p className="text-sm text-(--text-muted)">Amount Paid This Month</p>
               <p className="mt-2 text-2xl font-bold text-(--text-primary)">₱ {month_amount?.php ?? 0}</p>
               <p className="text-sm text-(--text-secondary)">$ {month_amount?.usd ?? 0}</p>
            </div>
            <div className="surface-card p-5">
               <p className="text-sm text-(--text-muted)">Amount Paid This Year</p>
               <p className="mt-2 text-2xl font-bold text-(--text-primary)">₱ {year_amount?.php ?? 0}</p>
               <p className="text-sm text-(--text-secondary)">$ {year_amount?.usd ?? 0}</p>
            </div>
         </section>

         <section className="surface-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
            <select value={filter_days} onChange={(e) => set_filter_days(e.target.value)} className="w-full rounded-xl px-3 py-2.5 text-sm sm:w-52">
               <option value="30">Last 30 days</option>
               <option value="90">Last 90 days</option>
               <option value="year">This Year</option>
               <option value="">All</option>
            </select>
            <select value={filter_category} onChange={(e) => set_filter_category(e.target.value === "" ? "" : Number(e.target.value))} className="w-full rounded-xl px-3 py-2.5 text-sm sm:w-56">
               <option value="">Category: All</option>
               {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
               ))}
               <option value={0}>None</option>
            </select>
         </section>
         <section className="surface-card overflow-hidden">
            {Object.keys(formatted_histories).length !== 0 ? Object.entries(formatted_histories).map(([group_label, histories]: [string, any]) => (
               <div key={group_label} className="border-b border-(--border) last:border-b-0">
                  <div className="bg-(--surface-2)/40 px-4 py-3 sm:px-5">
                     <h2 className="text-sm font-semibold uppercase tracking-wide text-(--text-muted)">{group_label}</h2>
                  </div>
                  <div className="divide-y divide-(--border)">
                     {histories.map((history: any) => (
                        <div key={history.id} className="grid gap-2 px-4 py-3 sm:grid-cols-[auto_1fr_auto_auto] sm:items-center sm:gap-4 sm:px-5">
                           <p className="text-sm text-(--text-muted)">{history.month_day}</p>
                           <p className="font-medium text-(--text-primary)">{history.subscription?.name}</p>
                           <span style={{ background: history.subscription?.category?.color_hex || 'var(--surface-3)' }} className="inline-flex w-fit rounded-full px-2.5 py-1 text-xs font-medium text-white/90">
                              {history.subscription?.category?.name || 'Uncategorized'}
                           </span>
                           <p className="text-sm font-semibold text-(--text-primary) sm:text-right">{history.currency === 'PHP' ? '₱' : '$'}{Number(history.amount).toFixed(2)}</p>
                        </div>
                     ))}
                  </div>
               </div>
            )) : (
               <div className="px-4 py-12 text-center text-sm text-(--text-muted)">No history found.</div>
            )}
         </section>
      </div>
   )
}