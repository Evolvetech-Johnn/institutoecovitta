import Fastify from 'fastify'
import cors from '@fastify/cors'
import * as dotenv from 'dotenv'

dotenv.config()

const fastify = Fastify({
  logger: true
})

import { registrationRoutes } from './routes'

fastify.register(cors, {
  origin: '*'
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
