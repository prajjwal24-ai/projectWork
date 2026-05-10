import * as React from 'react';
import { useState, useEffect } from 'react'
import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import { supabase } from './supabaseClient'
import './App.css'

function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true) // Loading state add ki hai

  useEffect(() => {
    // Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    // Listen for changes (login/logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      // console.log("Auth Event:", _event) 
      setSession(session)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])


  // Jab tak session check ho raha hai

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <p className="text-xl">Verifying Session...</p>
      </div>
    )
  }


  // Agar login nhi hai
if (!session) {
  return (
    <div className="min-h-screen bg-[#f0f5f6] flex items-center justify-center p-6 font-sans">
      {/* Main Card Container */}
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-white/50">
        
        {/* Header Section */}
        <div className="mb-10 text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-2">
            LOGIN
          </h2>
         
        </div>

        {/* Supabase Auth Component */}
        <Auth
          supabaseClient={supabase}
          providers={['google', 'github']}
          theme="light"
          appearance={{
            theme: ThemeSupa,
            variables: {
              default: {
                colors: {
                  brand: '#38BDF8',         // Light Ocean Blue
                  brandAccent: '#0EA5E9',   // Hover Blue
                  inputBackground: '#F8FAFC',
                  inputText: '#1e293b',
                  inputPlaceholder: '#94a3b8',
                  inputBorder: '#E2E8F0',
                  inputBorderFocus: '#38BDF8',
                },
              },
            },
            style: {
              button: { 
                borderRadius: '16px',
                height: '52px',
                fontSize: '15px',
                fontWeight: '700',
                border: 'none',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 10px 15px -3px rgba(56, 189, 248, 0.25)',
              },
              input: { 
                borderRadius: '14px', 
                padding: '12px 16px',
                fontSize: '14px',
                border: '1.5px solid #E2E8F0',
                transition: 'all 0.2s ease',
              },
              label: {
                fontSize: '13px',
                fontWeight: '600',
                color: '#64748B',
                marginBottom: '6px',
                marginLeft: '4px',
              },
              anchor: {
                color: '#0EA5E9',
                fontSize: '13px',
                fontWeight: '600',
                textDecoration: 'none',
              },
              divider: {
                margin: '24px 0',
              },
              container: {
                gap: '12px',
              },
              message: {
                fontSize: '13px',
                borderRadius: '12px',
              }
            }
          }}
        />
        
        {/* Footer info (Optional) */}
        <div className="mt-8 text-center">
          <p className="text-xs text-slate-400">
            Secure login powered by Supabase
          </p>
        </div>
      </div>
    </div>
  )
}
  // Agar login nahi hai
  if (!session) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#1f3538] p-8 rounded-xl shadow-2xl border border-gray-800">
          <h2 className="text-2xl font-bold text-white text-center mb-6">Login Page</h2>
          <Auth
            supabaseClient={supabase}
            appearance={{ 
              theme: ThemeSupa,
              style: {
                button: { borderRadius: '8px', borderColor: 'rgba(255,255,255,0.4)' },
                input: { borderRadius: '8px', backgroundColor: '#222', color: 'white' },
              }
            }}
            theme="dark"
            providers={['google', 'github']}
            // Ensure redirect occurs back to 5174
            redirectTo="http://localhost:5174/" 
          />
        </div>
      </div>
    )
  }

  // Agar login successful hai
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center border-b border-gray-700 pb-4">
          <h1 className="text-3xl font-bold text-green-400">welcome to main dashboard</h1>
          <button 
            onClick={() => supabase.auth.signOut()}
            className="bg-red-400 hover:bg-red-500 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Sign Out
          </button>
        </header>
        
        <main className="mt-10">
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <h2 className="text-xl font-semibold mb-2">Welcome back!</h2>
            <p className="text-gray-400">Logged in as: <span className="text-white">{session.user.email}</span></p>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App