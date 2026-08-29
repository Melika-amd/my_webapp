import { Redis } from '@upstash/redis'

const redis = Redis.fromEnv()

export default async function handler(request: Request) {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 })
  const subscription = await request.json()
  if (!subscription?.endpoint) return new Response('Invalid subscription', { status: 400 })
  await redis.set(`learnflow:subscription:${encodeURIComponent(subscription.endpoint)}`, subscription)
  return Response.json({ ok: true })
}
