import Fastify from 'fastify'
import cors from '@fastify/cors'
import rateLimit from '@fastify/rate-limit'
import * as dotenv from 'dotenv'

dotenv.config()

const fastify = Fastify({
  logger: true
})

import { registrationRoutes } from './routes'

fastify.register(cors, {
  origin: ['https://institutoecovitta.vercel.app', 'http://localhost:5174']
})

fastify.register(rateLimit, {
  max: 20,
  timeWindow: '1 minute'
})

fastify.register(registrationRoutes)

fastify.get('/', async (request, reply) => {
  return { hello: 'world' }
})

const start = async () => {
  try {
    const port = parseInt(process.env.PORT || '3001')
    await fastify.listen({ port, host: '0.0.0.0' })
    console.log(`Server listening on port ${port}`)
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}
start()
