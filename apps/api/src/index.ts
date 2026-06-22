import Fastify from 'fastify'
import corsPlugin from './plugins/cors'
import helmetPlugin from './plugins/helmet'
import rateLimitPlugin from './plugins/rate-limit'

const fastify = Fastify({ logger: true })

async function bootstrap() {
  await fastify.register(helmetPlugin)
  await fastify.register(corsPlugin)
  await fastify.register(rateLimitPlugin)

  fastify.get('/health', async () => ({ status: 'ok' }))

  const port = Number(process.env.PORT ?? 3001)
  await fastify.listen({ port, host: '0.0.0.0' })
}

bootstrap().catch((err) => {
  fastify.log.error(err)
  process.exit(1)
})
