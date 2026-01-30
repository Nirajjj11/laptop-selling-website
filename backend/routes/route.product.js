import express from 'express'
import { handlePostProduct,handleGetProduct } from '../controllers/product.controller.js'
import {handleGetRegisterUser, handlePostRegisterUser} from '../controllers/user.controller.js'
const router = express.Router()

router.get('/products',handleGetProduct)
// console.log(handleGetProduct)
router.post('/products',handlePostProduct)
// console.log(handlePostProduct)

router.get('/register',handlePostRegisterUser)
router.post('/register',handleGetRegisterUser)

export default router