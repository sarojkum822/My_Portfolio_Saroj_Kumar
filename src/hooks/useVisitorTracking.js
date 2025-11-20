import { useEffect, useRef } from 'react'
import { db } from '../lib/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

export const useVisitorTracking = () => {
  const hasTracked = useRef(false)

  const schedule = (callback) => {
    if (typeof window === 'undefined') return
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(callback, { timeout: 2000 })
    } else {
      setTimeout(callback, 400)
    }
  }

  useEffect(() => {
    // Only track once per session
    if (hasTracked.current) return

    const trackVisit = async () => {
      try {
        // Get visitor info
        const visitorData = {
          timestamp: serverTimestamp(),
          userAgent: navigator.userAgent,
          language: navigator.language,
          platform: navigator.platform,
          screenWidth: window.screen.width,
          screenHeight: window.screen.height,
          referrer: document.referrer || 'Direct',
          url: window.location.href,
        }

        // Add user info if logged in
        visitorData.userId = null
        visitorData.userEmail = null
        visitorData.userName = 'Visitor'

        // Store in Firestore
        await addDoc(collection(db, 'visitorLogs'), visitorData)

        // Send notification via webhook if configured
        const webhookUrl = import.meta.env.VITE_VISITOR_WEBHOOK_URL
        if (webhookUrl) {
          const notificationPayload = {
            type: 'visitor',
            message: '👁️ A visitor viewed your portfolio',
            visitor: {
              name: 'Anonymous',
              email: 'Not provided',
              isLoggedIn: false,
            },
            metadata: {
              timestamp: new Date().toISOString(),
              userAgent: navigator.userAgent,
              referrer: document.referrer || 'Direct',
              url: window.location.href,
            },
          }

          // Send to webhook (non-blocking)
          fetch(webhookUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(notificationPayload),
          }).catch((err) => {
            console.error('Failed to send visitor notification:', err)
          })
        }

        hasTracked.current = true
      } catch (error) {
        console.error('Error tracking visitor:', error)
      }
    }

    schedule(trackVisit)
  }, [])
}


