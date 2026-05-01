import * as React from 'react';
import { useState, useEffect } from 'react'
import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import { supabase } from './supabaseClient'
import './App.css'

function App() {
  const [session, setSession] = useState(null)

  useEffect(() => {
    // Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    // Listen for changes (login/logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  if (!session) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-gray-900 p-8 rounded-lg shadow-lg">
          <Auth
            supabaseClient={supabase}
            appearance={{ theme: ThemeSupa, }}
            theme="dark"
            providers={['google', 'github']}
            
          />
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <h1 className="text-primary text-3xl font-bold">Logged In!</h1>
      <button 
        onClick={() => supabase.auth.signOut()}
        className="mt-4 bg-primary text-white px-4 py-2 rounded"
      >
        Sign Out
      </button>
      {/* Your main Agency AI content goes here */}
    </div>
  )
}

export default App