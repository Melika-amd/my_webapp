import { Redis } from '@upstash/redis'
import webpush from 'web-push'

const redis = Redis.fromEnv()
webpush.setVapidDetails(process.env.VAPID_SUBJECT!, process.env.VITE_VAPID_PUBLIC_KEY!, process.env.VAPID_PRIVATE_KEY!)

export default async function handler(request: Request) {
  if (process.env.CRON_SECRET && request.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`) return new Response('Unauthorized', { status: 401 })
  const keys = await redis.keys('learnflow:subscription:*')
  const payload = JSON.stringify({ title: 'LearnFlow daily lesson', body: 'A new Agentic AI lesson is ready for you.', url: '/' })
  await Promise.all(keys.map(async key => {
    const subscription = await redis.get(key)
    try { await webpush.sendNotification(subscription as webpush.PushSubscription, payload) } catch { await redis.del(key) }
  }))
  return Response.json({ sent: keys.length })
}
