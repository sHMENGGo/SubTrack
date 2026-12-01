import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react'
import { custom_fetch } from '../../services/api'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'

export default function LoginForm(props: any) {
   const navigate = useNavigate()

   const [email, set_email] = useState('')
   const [password, set_password] = useState('')
   const [remember_me, set_remember_me] = useState(false)
   const [show_password, set_show_password] = useState(false)
   const [loading, set_loading] = useState(false)

   const login = async (e: React.FormEvent)=> {
      e.preventDefault()
      set_loading(true)
      try {
         const data = await custom_fetch('login', {
            method: 'POST',
            body: JSON.stringify({ email, password, remember_me })
         })
         navigate('/dashboard', {replace: true})
         toast.success(data.message)
      } catch(err: any) {
         toast.error(err.message)
         console.log('Error login: ', err.message)
      }
      finally {set_loading(false)}
   }

   return (
      <div className="mx-auto w-full max-w-md">
         <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-(--text-primary)">Welcome back</h2>
            <p className="mt-2 text-sm text-(--text-muted)">Sign in to manage your subscriptions and budgets.</p>
         </div>
         <form onSubmit={login} className="flex flex-col gap-5">
            <div>
               <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-(--text-secondary)">Email</label>
               <input type="email" id="email" value={email} onChange={(e) => set_email(e.target.value)} placeholder="name@example.com" required autoFocus className="w-full rounded-xl px-4 py-3 text-sm" />
            </div>
            <div>
               <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-(--text-secondary)">Password</label>
               <div className="relative">
                  <input type={show_password ? 'text' : 'password'} id="password" value={password} onChange={(e) => set_password(e.target.value)} placeholder="••••••••" required className="w-full rounded-xl px-4 py-3 pr-11 text-sm" />
                  <button type="button" onClick={() => set_show_password(!show_password)} className="absolute right-3 top-1/2 -translate-y-1/2 text-(--text-muted) hover:text-(--text-primary)" aria-label={show_password ? 'Hide password' : 'Show password'}>
                     <FontAwesomeIcon icon={show_password ? faEye : faEyeSlash} />
                  </button>
               </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
               <label className="flex items-center gap-2 text-sm text-(--text-muted)">
                  <input type="checkbox" checked={remember_me} onChange={(e) => set_remember_me(e.target.checked)} className="h-4 w-4 rounded" />
                  <span>Remember me</span>
               </label>
               <button type="button" onClick={() => props.set_show_form('forgot')} className="text-left text-sm font-semibold text-(--fill-accent) hover:text-blue-400">Forgot password?</button>
            </div>
            <button type="submit" disabled={loading} className="mt-1 w-full rounded-xl bg-(--fill-accent) px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-70">{loading ? 'Signing in...' : 'Sign in'}</button>
         </form>
         <p className="mt-8 text-center text-sm text-(--text-muted)">
            Don't have an account?{' '}
            <button type="button" onClick={() => { props.set_show_form('register'); props.clear_reg_input?.() }} className="font-semibold text-(--fill-accent) hover:text-blue-400">Register here</button>
         </p>
      </div>
   )
}