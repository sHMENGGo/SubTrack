import { Toaster as HotToaster } from "react-hot-toast";

export default function Toaster() {
   return (
      <HotToaster
         position="top-center"
         containerStyle={{ zIndex: 99999 }}
         toastOptions={{
            style: {
               background: 'var(--surface-2)',
               color: 'var(--text-primary)',
               border: '1px solid var(--border)',
               borderRadius: '0.75rem',
               boxShadow: 'var(--shadow-soft)',
            },
            success: {
               iconTheme: { primary: 'var(--fill-safe)', secondary: '#fff' },
            },
            error: {
               iconTheme: { primary: 'var(--fill-danger)', secondary: '#fff' },
            },
         }}
      />
   )
}