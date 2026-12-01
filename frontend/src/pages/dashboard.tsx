import { custom_fetch } from "../services/api"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import CategorySpent from "../components/dashboard/category_spent"
import Renewals from "../components/dashboard/renewals"
import Notifications from "../components/dashboard/notifications"
import Budget from "../components/dashboard/budget"

export default function Dashboard() {
   // Get monthly spend
   const [monthly_usd, set_monthly_usd] = useState(0)
   const [monthly_php, set_monthly_php] = useState(0)
   useEffect(()=> {
      const get_monthly_spend = async ()=> {
         try {
            const data = await custom_fetch('dashboard/monthly_spend')
            set_monthly_usd(data.monthly_usd)
            set_monthly_php(data.monthly_php)
         } catch (err: any) {
            toast.error(err.message)
            console.log('Error getting monthly spend: ', err)
         }
      }; get_monthly_spend()
   }, [])

   // Get active subscriptions
   const [active_subs, set_active_subs] = useState(0)
   useEffect(()=> {
      const get_active_subs = async ()=> {
         try {
            const data = await custom_fetch('dashboard/total/active_sub')
            set_active_subs(data.active_subs)
         } catch (err: any) {
            toast.error(err.message)
            console.log('Error getting active subscriptions: ', err)
         }
      }; get_active_subs()
   }, [])

   // Get 1 week due subscriptions
   const [due_1_week, set_due_1_week] = useState(0)
   useEffect(()=> {
      const get_due_1_week = async ()=> {
         try {
            const data = await custom_fetch('dashboard/total/due_1_week')
            set_due_1_week(data.due_1_week)
         } catch (err: any) {
            toast.error(err.message)
            console.log('Error getting active subscriptions: ', err)
         }
      }; get_due_1_week()
   }, [])

   // Get total budget
   const [php_budget, set_php_budget] = useState(0)
   const [usd_budget, set_usd_budget] = useState(0)
   useEffect(()=> {
      const get_budget = async ()=> {
         try {
            const data = await custom_fetch('dashboard/total/budget')
            set_usd_budget(data.total_usd)
            set_php_budget(data.total_php)
         } catch (err: any) {
            toast.error(err.message)
            console.log('Error getting total budget: ', err)
         }
      }; get_budget()
   }, [])

   return (
      <div className="flex w-full flex-col gap-6">
         <section className="space-y-1">
            <p className="text-sm font-medium text-(--fill-accent)">Overview</p>
            <h1 className="page-title">Dashboard</h1>
            <p className="text-sm text-(--text-muted)">Track spending, renewals, and budget health at a glance.</p>
         </section>

         <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="surface-card p-5">
               <p className="text-sm text-(--text-muted)">Monthly Spend</p>
               <p className="mt-3 text-2xl font-bold text-(--text-primary)">₱ {monthly_php}</p>
               <p className="text-sm text-(--text-secondary)">$ {monthly_usd}</p>
            </div>
            <div className="surface-card p-5">
               <p className="text-sm text-(--text-muted)">Active Subscriptions</p>
               <p className="mt-3 text-3xl font-bold text-(--text-primary)">{active_subs}</p>
               <p className="text-sm text-(--text-secondary)">Currently tracked</p>
            </div>
            <div className="surface-card p-5">
               <p className="text-sm text-(--text-muted)">Due in 7 Days</p>
               <p className="mt-3 text-3xl font-bold text-(--text-primary)">{due_1_week}</p>
               <p className="text-sm text-(--text-secondary)">Upcoming renewals</p>
            </div>
            <div className="surface-card p-5">
               <p className="text-sm text-(--text-muted)">Total Budget</p>
               <p className="mt-3 text-2xl font-bold text-(--text-primary)">₱ {php_budget}</p>
               <p className="text-sm text-(--text-secondary)">$ {usd_budget}</p>
            </div>
         </section>

         <section className="grid grid-cols-1 gap-4 xl:grid-cols-5">
            <div className="flex flex-col gap-4 xl:col-span-3">
               <Renewals />
               <CategorySpent />
            </div>
            <div className="flex flex-col gap-4 xl:col-span-2">
               <Notifications />
               <Budget />
            </div>
         </section>
      </div>
   )
}