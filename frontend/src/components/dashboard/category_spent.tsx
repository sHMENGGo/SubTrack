import { useState, useEffect } from "react"
import { custom_fetch } from "../../services/api"
import toast from "react-hot-toast"

export default function CategorySpent() {
   const [toggle, set_toggle] = useState('PHP')
   const [category_spent, set_category_spent] = useState<any>([])
   useEffect(()=> {
      const get_category_spent = async ()=> {
         try {
            const data = await custom_fetch('dashboard/category_spent', {
               method: 'POST', 
               body: JSON.stringify({ toggle })
            })
            set_category_spent(data.spent_category)
         } catch (err: any) {
            toast.error(err.message)
            console.log('Error getting total budget: ', err)
         }
      }; get_category_spent()
   }, [toggle])

   const [symbol, set_symbol] = useState('')
   useEffect(()=> {
      set_symbol(toggle === 'PHP' ? '₱' : '$')
   }, [toggle])


   return (
      <section className="surface-card flex flex-col gap-4 p-5">
         <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-semibold text-(--text-primary)">Spend by Category</h2>
            <div onClick={() => set_toggle(toggle === 'PHP' ? 'USD' : 'PHP')} className="relative flex w-full max-w-44 cursor-pointer items-center rounded-full border border-(--border) bg-(--surface-2) p-1 text-sm">
               <div className={`${toggle === 'PHP' ? 'translate-x-0' : 'translate-x-full'} absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-(--fill-accent) transition-transform`} />
               <span className="relative z-10 w-1/2 py-1 text-center text-(--text-primary)">PHP</span>
               <span className="relative z-10 w-1/2 py-1 text-center text-(--text-primary)">USD</span>
            </div>
         </div>

         {/* Progress */}
         {category_spent.length !== 0 ? category_spent.map((c: any) => {
            const safe_max = c.category_budget > 0 ? c.category_budget : 1; 
            const bar_width = (c.total_amount / safe_max) * 100;

            return (
               <section key={c.category_id} className="w-full">
                  <section className="flex justify-between items-end">
                     <div className="flex justify-between w-1/2 items-center" >
                        <h1 className="truncate" >{c.category_name}</h1>
                     </div>
                     <h2 className="text-sm text-nowrap md:text-wrap" >{symbol} {c.total_amount} of {symbol} {c.category_budget}</h2>
                  </section>
                  {/* Progress bar */}
                  <div className="w-full h-2 bg-(--surface-1) rounded-full relative">
                     <div 
                        className={`${bar_width > 0 && bar_width <= 25 ? 'bg-(--fill-safe)' : bar_width > 25 && bar_width <= 50 ? 'bg-(--fill-accent)' : bar_width >= 50 && bar_width <= 75 ? 'bg-(--fill-warning)' : bar_width > 75 ? 'bg-(--fill-danger)' : ''} absolute h-2 rounded-full transition-all duration-500`} 
                        style={{ width: `${bar_width > 100 ? 100 : bar_width}%` }}
                     ></div>
                  </div>
               </section>
            )
         }) : (
            <h2 className="place-self-center text-lg " >No Category or spent this month.</h2>
         )}
      </section>
   )
}