import express from 'express'
import { signIn, signOut, signUp } from '../controllers/authController.js'

const route = express.Router()

route.post('/signup', signUp)

route.post('/signin', signIn)

route.post('/signout', signOut)

export default route