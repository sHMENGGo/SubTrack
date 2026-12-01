import { useState } from "react"
import SubscriptionAdd from "../components/subscription/add"
import SubscriptionGet from "../components/subscription/get"
import SubscriptionEdit from "../components/subscription/edit"
import SubscriptionDelete from "../components/subscription/delete"

export default function Subscription() {
   const [refresh, set_refresh] = useState<boolean>(false)

   const [show_add_sub, set_show_add_sub] = useState<boolean>(false)
   const [sub_to_edit, set_sub_to_edit] = useState<any | null>(null)
   const [sub_to_delete, set_sub_to_delete] = useState<any | null>(null)

   return (
      <main className="flex h-full w-full flex-col gap-6 overflow-x-hidden overflow-y-auto">
         <section className="space-y-1">
            <p className="text-sm font-medium text-(--fill-accent)">Manage</p>
            <h1 className="page-title">Subscriptions</h1>
            <p className="text-sm text-(--text-muted)">Add, filter, and track all your recurring payments.</p>
         </section>
         {/* Subscription List */}
         <SubscriptionGet 
            open={()=> set_show_add_sub(true)}
            set_show_add_sub={set_show_add_sub} 
            set_sub_to_edit={set_sub_to_edit}
            set_sub_to_delete={set_sub_to_delete}
            refresh={refresh}
         />

         {/* Add Form */}
         {show_add_sub && (
            <SubscriptionAdd 
               close={()=> set_show_add_sub(false)} 
               set_refresh={set_refresh}
            />
         )}    

         {/* Edit form */}
         {sub_to_edit && (
            <SubscriptionEdit 
               subscription={sub_to_edit}
               close={()=> set_sub_to_edit(null)}
               set_refresh={set_refresh} 
            />
         )}

         {/* Delete Confirmation */}
         {sub_to_delete && (
            <SubscriptionDelete
               subscription={sub_to_delete}
               close={()=> set_sub_to_delete(null)}
               set_refresh={set_refresh}
            />
         )}
      </main>
   )
}