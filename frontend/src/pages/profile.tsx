import React, { useState } from "react"
import { useEffect } from "react"
import { custom_fetch } from "../services/api"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import toast from "react-hot-toast"
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons"

export default function Profile() {
   const [refresh, set_refresh] = useState<boolean>(false)
   const [edit_mode, set_edit_mode] = useState('')
   const code_enabled = edit_mode === 'email' || edit_mode === 'password'
   const [code, set_code] = useState('')
   const [verifying_code, set_verifying_code] = useState<boolean>(false)

   // Get profile
   const [name, set_name] = useState('')
   const [email, set_email] = useState('')
   useEffect(()=> {
      const get_profile = async () => {
         try {
            const data = await custom_fetch('profile')
            set_name(data.name)
            set_email(data.email)
         } catch (error: any) {
            console.error('Error fetching profile:', error)
            toast.error(error.message)
         }
      }
      get_profile()
   }, [refresh])

   // Edit name
   const [new_name, set_new_name] = useState('')
   const [saving_name, set_saving_name] = useState(false)
   useEffect(()=> { if(edit_mode === 'name') set_new_name(name) }, [edit_mode, name])
   const save_name = async (e: React.SubmitEvent) => {
      e.preventDefault()
      set_saving_name(true)
      try {
         await custom_fetch('profile/edit/name', {
            method: 'PUT',
            body: JSON.stringify({ name: new_name })
         })
         set_new_name('')
         toast.success('Name updated successfully.')
         set_edit_mode('')
         set_refresh((prev:boolean)=> !prev)
      } catch (error: any) {
         console.error('Error updating name:', error)
         toast.error(error.message)
      } finally { set_saving_name(false) }
   }

   // Edit password, send code
   const [password_sending_code, set_password_sending_code] = useState(false)
   const edit_password_send_code = async (e: React.MouseEvent<HTMLButtonElement>)=> {
      e.preventDefault()
      set_password_sending_code(true)
      try {
         const data = await custom_fetch('profile/edit/password/send_code', {
            method: 'POST',
            body: JSON.stringify({ email })
         })
         toast.success(data.message)
      } catch (error: any) {
         console.error('Error sending code:', error)
         toast.error(error.message)
      } finally { set_password_sending_code(false) }
   }

   // Verify code and save password
   const [current_password, set_current_password] = useState('')
   const [new_password, set_new_password] = useState('')
   const edit_password_verify_code = async (e: React.SubmitEvent) => {
      e.preventDefault()
      set_verifying_code(true)
      try {
         const data = await custom_fetch('profile/edit/password/verify_code', {
            method: 'PUT',
            body: JSON.stringify({ email, code, current_password, new_password })
         })
         set_current_password('')
         set_new_password('')
         set_code('')
         toast.success(data.message)
         set_edit_mode('')
         set_refresh((prev:boolean)=> !prev)
      } catch (error: any) {
         console.error('Error verifying code:', error)
         toast.error(error.message)
      } finally { set_verifying_code(false) }
   }

   // Edit email, send code
   const [email_sending_code, set_email_sending_code] = useState<boolean>(false)
   const [new_email, set_new_email] = useState<string>('')
   useEffect(()=> { if(edit_mode === 'email') set_new_email(email) }, [edit_mode, email])
   const edit_email_send_code = async (e: React.MouseEvent<HTMLButtonElement>)=> {
      e.preventDefault()
      set_email_sending_code(true)
      try {
         const data = await custom_fetch('profile/edit/email/send_code', {
            method: 'PUT',
            body: JSON.stringify({ new_email })
         })
         toast.success(data.message)
      } catch (error: any) {
         console.error('Error sending code:', error)
         toast.error(error.message)
      } finally { set_email_sending_code(false) }
   }

   // Edit email, verify and save new email
   const edit_email_verify_code = async (e: React.SubmitEvent)=> {
      e.preventDefault()
      set_verifying_code(true)
      try {
         const data = await custom_fetch('profile/edit/email/verify_code', {
            method: 'PUT',
            body: JSON.stringify({ code, new_email })
         })
         set_new_email('')
         set_code('')
         toast.success(data.message)
         set_edit_mode('')
         set_refresh((prev:boolean)=> !prev)
      } catch (error: any) {
         console.error('Error verifying code:', error)
         toast.error(error.message)
      } finally { set_verifying_code(false) }
   }

   return (
      <div className="flex w-full flex-col gap-6">
         <section className="space-y-1">
            <p className="text-sm font-medium text-(--fill-accent)">Account</p>
            <h1 className="page-title">Profile</h1>
            <p className="text-sm text-(--text-muted)">Manage your name, email, and password.</p>
         </section>

         <div className="surface-card mx-auto w-full max-w-3xl p-5 sm:p-8">
            <div className="flex flex-col gap-6">
               <form onSubmit={save_name} className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-(--text-secondary)">Name</label>
                  <div className={`flex gap-3 ${edit_mode === 'name' ? 'flex-col sm:flex-row sm:items-center' : 'items-center'}`}>
                     <input type="text" value={edit_mode === 'name' ? new_name : ''} onChange={(e) => set_new_name(e.target.value)} placeholder={name} disabled={edit_mode !== 'name'} className={`${edit_mode === 'name' ? 'opacity-100' : 'opacity-60'} w-full rounded-xl px-4 py-3 text-sm`} />
                     {edit_mode === 'name' ? (
                        <div className="flex gap-2">
                           <button type="submit" className="rounded-xl bg-green-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-500">{saving_name ? 'Saving...' : 'Save'}</button>
                           <button type="button" onClick={() => set_edit_mode('')} className="rounded-xl border border-(--border) bg-(--surface-2) px-4 py-2.5 text-sm text-(--text-secondary)">Cancel</button>
                        </div>
                     ) : (
                        <button type="button" onClick={() => set_edit_mode('name')} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-(--border) bg-(--surface-2) text-(--fill-accent) hover:text-blue-400" aria-label="Edit name">
                           <FontAwesomeIcon icon={faPenToSquare} />
                        </button>
                     )}
                  </div>
               </form>

               <form onSubmit={edit_password_verify_code} className="flex flex-col gap-2">
                  <label htmlFor="current_password" className="text-sm font-medium text-(--text-secondary)">Current Password</label>
                  <div className={`flex gap-3 ${edit_mode === 'password' ? 'flex-col sm:flex-row sm:items-center' : 'items-center'}`}>
                     <input type="password" value={current_password} placeholder="••••••••" onChange={(e) => set_current_password(e.target.value)} disabled={edit_mode !== 'password'} className={`${edit_mode === 'password' ? 'opacity-100' : 'opacity-60'} w-full rounded-xl px-4 py-3 text-sm`} />
                     {edit_mode === 'password' ? (
                        <div className="flex gap-2">
                           <button type="button" onClick={edit_password_send_code} className="rounded-xl bg-green-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-500 whitespace-nowrap">{password_sending_code ? 'Sending...' : 'Send code'}</button>
                           <button type="button" onClick={() => set_edit_mode('')} className="rounded-xl border border-(--border) bg-(--surface-2) px-4 py-2.5 text-sm text-(--text-secondary)">Cancel</button>
                        </div>
                     ) : (
                        <button type="button" onClick={() => set_edit_mode('password')} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-(--border) bg-(--surface-2) text-(--fill-accent) hover:text-blue-400" aria-label="Edit password">
                           <FontAwesomeIcon icon={faPenToSquare} />
                        </button>
                     )}
                  </div>
               </form>

               {edit_mode === 'password' && (
                  <div className="flex flex-col gap-2">
                     <label htmlFor="new_password" className="text-sm font-medium text-(--text-secondary)">New Password</label>
                     <input type="password" value={new_password} placeholder="••••••••" onChange={(e) => set_new_password(e.target.value)} className="w-full rounded-xl px-4 py-3 text-sm" />
                  </div>
               )}

               <form onSubmit={edit_email_verify_code} className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-(--text-secondary)">Email</label>
                  <div className={`flex gap-3 ${edit_mode === 'email' ? 'flex-col sm:flex-row sm:items-center' : 'items-center'}`}>
                     <input type="email" value={edit_mode === 'email' ? new_email : ''} onChange={(e) => set_new_email(e.target.value)} placeholder={email} disabled={edit_mode !== 'email'} className={`${edit_mode === 'email' ? 'opacity-100' : 'opacity-60'} w-full rounded-xl px-4 py-3 text-sm`} />
                     {edit_mode === 'email' ? (
                        <div className="flex gap-2">
                           <button type="button" onClick={edit_email_send_code} className="rounded-xl bg-green-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-500 whitespace-nowrap">{email_sending_code ? 'Sending...' : 'Send code'}</button>
                           <button type="button" onClick={() => set_edit_mode('')} className="rounded-xl border border-(--border) bg-(--surface-2) px-4 py-2.5 text-sm text-(--text-secondary)">Cancel</button>
                        </div>
                     ) : (
                        <button type="button" onClick={() => set_edit_mode('email')} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-(--border) bg-(--surface-2) text-(--fill-accent) hover:text-blue-400" aria-label="Edit email">
                           <FontAwesomeIcon icon={faPenToSquare} />
                        </button>
                     )}
                  </div>
               </form>

               {code_enabled && (
                  <form onSubmit={edit_password_verify_code} className="surface-panel mx-auto flex w-full max-w-md flex-col gap-3 p-4">
                     <label htmlFor="code" className="text-sm font-medium text-(--text-secondary)">Enter 6-digit code sent to your email</label>
                     <div className="flex flex-col gap-3 sm:flex-row">
                        <input type="text" placeholder="••••••" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="one-time-code" value={code} required onChange={(e) => set_code(e.target.value.replace(/[^0-9]/g, '').slice(0, 6))} className="w-full rounded-xl px-4 py-3 text-center tracking-[0.4em] text-sm" />
                        <button type="submit" className="rounded-xl bg-green-600 px-4 py-3 text-sm font-medium text-white hover:bg-green-500 whitespace-nowrap">{verifying_code ? 'Verifying...' : 'Submit'}</button>
                     </div>
                  </form>
               )}
            </div>
         </div>
      </div>
   )
}