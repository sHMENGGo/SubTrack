import { useState } from "react"
import CategoryGet from '../components/category/get'
import CategoryAdd from "../components/category/add"
import CategoryEdit from "../components/category/edit"
import CategoryDelete from "../components/category/delete"

export default function Category() {
   const [refresh, set_refresh] = useState(false)

   const [show_add_category, set_show_add_category] = useState(false)
   const [cat_to_edit, set_cat_to_edit] = useState<any | null>(null)
   const [cat_to_delete, set_cat_to_delete] = useState<any | null>(null)

   return (
      <main className="flex h-full w-full flex-col gap-6">
         <section className="space-y-1">
            <p className="text-sm font-medium text-(--fill-accent)">Organize</p>
            <h1 className="page-title">Categories</h1>
            <p className="text-sm text-(--text-muted)">Group subscriptions and keep spending organized.</p>
         </section>
         <div className="flex w-full justify-center">
         {/* Category cards */}
         <CategoryGet
            refresh={refresh}
            open={()=> set_show_add_category(true)}
            set_cat_to_edit={set_cat_to_edit}
            set_cat_to_delete={set_cat_to_delete}
         />

         {/* Add category form */}
         {show_add_category && (
            <CategoryAdd
               set_refresh={set_refresh}
               close={()=> set_show_add_category(false)}
            />
         )}

         {/* Edit category form */}
         {cat_to_edit && (
            <CategoryEdit 
               set_refresh={set_refresh}
               close={()=> set_cat_to_edit(null)}
               category={cat_to_edit}
            />
         )}

         {/* Delete category confirmation */}
         {cat_to_delete && (
            <CategoryDelete 
               set_refresh={set_refresh}
               close={()=> set_cat_to_delete(null)}
               category={cat_to_delete}
            />
         )}
         </div>
      </main>
   )
}