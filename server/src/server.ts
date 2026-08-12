import 'dotenv/config'
import { app } from './app'
import { connectDatabase } from './config/database'

const port = Number(process.env.PORT) || 3001

async function startServer() {
  try {
    await connectDatabase()

    app.listen(port, () => {
      console.log(`API server listening on http://localhost:${port}`)
    })
  } catch (error) {
    console.error('Failed to start API server.')

    if (error instanceof Error) {
      console.error(error.message)
    }

    process.exit(1)
  }
}

void startServer()
