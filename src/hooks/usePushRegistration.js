import { useEffect } from 'react'
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../lib/firebase'

const base64ToUint8Array = (base64String) => {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray
}

const hashEndpoint = async (endpoint) => {
  const encoder = new TextEncoder()
  const data = encoder.encode(endpoint)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export const usePushRegistration = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!('Notification' in window) || !('serviceWorker' in navigator)) return

    const alreadyAttempted = localStorage.getItem('portfolio_push_opt_in')
    if (alreadyAttempted) return

    const register = async () => {
      try {
        const permission = await Notification.requestPermission()
        if (permission !== 'granted') {
          localStorage.setItem('portfolio_push_opt_in', 'denied')
          return
        }

        const registration = await navigator.serviceWorker.register('/push-sw.js')
        const existing = await registration.pushManager.getSubscription()
        if (existing) {
          localStorage.setItem('portfolio_push_opt_in', 'granted')
          return
        }

        const applicationServerKey = import.meta.env.VITE_PUSH_PUBLIC_KEY
        if (!applicationServerKey) {
          console.warn('Missing VITE_PUSH_PUBLIC_KEY, skip push registration')
          return
        }

        const subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: base64ToUint8Array(applicationServerKey),
        })

        const endpointHash = await hashEndpoint(subscription.endpoint)
        await setDoc(doc(collection(db, 'pushSubscriptions'), endpointHash), {
          subscription,
          createdAt: serverTimestamp(),
        })

        localStorage.setItem('portfolio_push_opt_in', 'granted')
      } catch (error) {
        console.error('Push registration failed:', error)
      }
    }

    const timer = setTimeout(register, 1500)
    return () => clearTimeout(timer)
  }, [])
}

