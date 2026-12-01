import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlassChart, faListCheck, faCircleInfo, faWallet, faTriangleExclamation, faBell } from '@fortawesome/free-solid-svg-icons';
import LoginForm from '../components/login/login_form';
import RegisterForm from '../components/login/register_form';
import RecoverAccountForm from '../components/login/recover_account_form';

export default function Login() {
   const [show_form, set_show_form] = useState('login')

   return (
      <main className="min-h-screen bg-(--page-bg) px-4 py-6 sm:px-6 lg:px-8">
         <div className="mx-auto grid min-h-[calc(100vh-3rem)] w-full max-w-7xl items-stretch gap-6 lg:grid-cols-[1.35fr_1fr]">
            <section className="surface-card flex flex-col justify-center gap-6 p-6 sm:p-8 lg:p-10">
               <div className="flex items-center gap-2 text-(--text-primary)">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-(--fill-accent)/15 text-(--fill-accent)">
                     <FontAwesomeIcon icon={faMagnifyingGlassChart} />
                  </span>
                  <h1 className="text-xl font-bold tracking-tight sm:text-2xl">$ubTrack</h1>
               </div>
               <div className="space-y-3">
                  <p className="text-sm font-medium uppercase tracking-[0.18em] text-(--fill-accent)">Subscription control</p>
                  <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-(--text-primary) sm:text-4xl">Never lose track of what you are paying for.</h2>
                  <p className="max-w-2xl text-sm leading-relaxed text-(--text-secondary) sm:text-base">Keep every subscription in one place, monitor spend against budgets, and get reminders before renewals catch you off guard.</p>
               </div>
               <div className="grid gap-4 sm:grid-cols-2">
                  <div className="surface-panel p-4"><div className="mb-2 inline-flex rounded-lg bg-(--fill-safe)/15 p-2 text-(--fill-safe)"><FontAwesomeIcon icon={faListCheck} /></div><h3 className="font-semibold text-(--text-primary)">Organized subscriptions</h3><p className="mt-1 text-sm text-(--text-muted)">All recurring payments in one clear view.</p></div>
                  <div className="surface-panel p-4"><div className="mb-2 inline-flex rounded-lg bg-amber-500/15 p-2 text-amber-300"><FontAwesomeIcon icon={faWallet} /></div><h3 className="font-semibold text-(--text-primary)">Budget awareness</h3><p className="mt-1 text-sm text-(--text-muted)">Track limits by category in real time.</p></div>
                  <div className="surface-panel p-4"><div className="mb-2 inline-flex rounded-lg bg-yellow-500/15 p-2 text-yellow-300"><FontAwesomeIcon icon={faTriangleExclamation} /></div><h3 className="font-semibold text-(--text-primary)">Early overspend alerts</h3><p className="mt-1 text-sm text-(--text-muted)">Spot risk before month-end surprises.</p></div>
                  <div className="surface-panel p-4"><div className="mb-2 inline-flex rounded-lg bg-(--fill-accent)/15 p-2 text-(--fill-accent)"><FontAwesomeIcon icon={faBell} /></div><h3 className="font-semibold text-(--text-primary)">Renewal reminders</h3><p className="mt-1 text-sm text-(--text-muted)">Avoid surprise charges from forgotten plans.</p></div>
               </div>
               <div className="flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 text-sm text-amber-100">
                  <FontAwesomeIcon icon={faCircleInfo} className="mt-0.5 shrink-0" />
                  <p>SubTrack helps you monitor subscriptions and spending. It does not cancel services for you.</p>
               </div>
            </section>

            <section className="surface-card flex items-center p-6 sm:p-8">
               <div className="w-full">
                  {show_form === 'login' && <LoginForm set_show_form={set_show_form} />}
                  {show_form === 'register' && <RegisterForm set_show_form={set_show_form} />}
                  {show_form === 'forgot' && <RecoverAccountForm set_show_form={set_show_form} />}
               </div>
            </section>
         </div>
      </main>
   );
} 