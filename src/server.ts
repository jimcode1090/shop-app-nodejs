import express, { Application } from 'express'
import appRoutes from '~/globals/routes/appRoutes'

class Server {
  private readonly app: Application

  constructor() {
    this.app = express()
  }

  public start(): void {
    this.setupMiddleware()
    this.setupRoutes()
    this.setupGlobalError()
    this.listenServer()
  }

  private setupMiddleware(): void {
    this.app.use(express.json())
  }

  private setupGlobalError(): void {}

  private setupRoutes(): void {
    appRoutes(this.app)
  }

  private listenServer() {
    const port = process.env.PORT || 4000
    this.app.listen(port, () => {
      console.log('Connected to server with port: ', port)
    })
  }
}

export default Server
