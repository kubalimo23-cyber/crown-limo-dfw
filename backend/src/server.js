import app from './app.js'
import { config } from './config.js'

const PORT = config.port

app.listen(PORT, () => {
  console.log(`Crown Limo DFW API running on http://localhost:${PORT}`)
  console.log(`Environment: ${config.nodeEnv}`)
})
