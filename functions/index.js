import * as admin from 'firebase-admin'
import * as functions from 'firebase-functions'
import webpush from 'web-push'

if (!admin.apps.length) {
  admin.initializeApp()
}

const db = admin.firestore()

const getVapidKeys = () => {
  const publicKey = functions.config().push?.public_key
  const privateKey = functions.config().push?.private_key

  if (!publicKey || !privateKey) {
    throw new Error('Missing push.public_key or push.private_key config')
  }

  return { publicKey, privateKey }
}

export const notifyVisitor = functions.firestore
  .document('visitorLogs/{visitId}')
  .onCreate(async (snap) => {
    const visit = snap.data()
    const { publicKey, privateKey } = getVapidKeys()
    webpush.setVapidDetails('mailto:sarojkum822@gmail.com', publicKey, privateKey)

    const subscriptionsSnap = await db.collection('pushSubscriptions').get()
    if (subscriptionsSnap.empty) {
      console.info('No push subscriptions registered yet.')
      return null
    }

    const payload = JSON.stringify({
      title: 'Portfolio visit',
      body: visit?.referrer
        ? `New visitor via ${visit.referrer}`
        : 'Someone is browsing your portfolio now.',
      metadata: {
        url: visit?.url || 'https://your-portfolio-site.com',
        timestamp: visit?.timestamp?.toDate?.().toISOString?.() || new Date().toISOString(),
      },
    })

    const sendPromises = []

    subscriptionsSnap.forEach((docSnap) => {
      const subscription = docSnap.data().subscription
      if (!subscription) return

      const sendPromise = webpush
        .sendNotification(subscription, payload)
        .catch(async (error) => {
          console.error('Push send failed:', error)
          // Clean up invalid subscription
          if (error.statusCode === 410 || error.statusCode === 404) {
            await docSnap.ref.delete()
          }
        })

      sendPromises.push(sendPromise)
    })

    await Promise.all(sendPromises)
    return null
  })

