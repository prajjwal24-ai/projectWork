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