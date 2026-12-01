import { Outlet } from "react-router";
import Header from "./header";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { custom_fetch } from "../services/api";

export default function Layout() {
   const navigate = useNavigate()
   const [checking, set_checking] = useState(true)

   useEffect(() => {
      const check_login = async () => {
         try {
            await custom_fetch('me')
         } catch (err) {
            navigate('/login', { replace: true })
            console.log('Error checking if logged in: ', err)
         } finally {
            set_checking(false)
         }
      }
      check_login()
   }, [navigate])

   return (
      <div className="min-h-screen bg-(--page-bg) text-(--text-primary)">
         <Header />
         <main className="app-shell">
            {checking ? (
               <div className="surface-card flex min-h-[50vh] items-center justify-center p-8">
                  <div className="flex items-center gap-3 text-(--text-secondary)">
                     <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-(--fill-accent)" />
                     <span className="text-sm font-medium sm:text-base">Checking session...</span>
                  </div>
               </div>
            ) : (
               <Outlet />
            )}
         </main>
      </div>
   )
}