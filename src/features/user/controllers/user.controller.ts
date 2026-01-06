import { NextFunction, Request, Response } from 'express'

class UserController {
  public async getAll(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({
      message: 'Get All users successfully',
      data: []
    })
  }
}

export const userController = new UserController()
