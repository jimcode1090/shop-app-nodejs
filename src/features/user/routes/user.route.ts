import express from 'express'
import { userController } from '~/features/user/controllers/user.controller'

const userRoute = express.Router()

userRoute.get('/', userController.getAll)

export default userRoute
