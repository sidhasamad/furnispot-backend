import express from 'express'
import { tryCatch } from '../../../../utilis/tryCatch.js'
import { loginHandler, userRegister } from '../../controller/userController/userController.js'
import { addToWishlist, getWishlist, removeWishlist } from '../../controller/wishlistController/wishlistController.js'
import { addToCart,decrementQuantity,getCart, incrementQuantity, removeFromCart } from '../../controller/cartcontroller/cartController.js'
import { addToOrders, getOrders } from '../../controller/orderController/orderController.js'
import { createOrder, paymentVarification } from '../../controller/paymentController/paymentController.js'
import { isAuthenticate } from '../../middlewares/isAuth/isAuth.js'

const router = express.Router()

router.post("/register", tryCatch(userRegister))

router.post("/login",tryCatch(loginHandler)) 

router.post("/addToCart/:userId",isAuthenticate,tryCatch(addToCart))

router.get('/getcart/:id',tryCatch(getCart))

router.delete('/deleteitem/:id',tryCatch(removeFromCart))

router.patch('/increment/:id',tryCatch(incrementQuantity)) 

router.patch('/decrement/:id',tryCatch(decrementQuantity))

router.post('/addtowishlist/:id', isAuthenticate,tryCatch(addToWishlist))

router.get('/getwishlist/:id',tryCatch(getWishlist))

router.delete('/deletewishlistitem/:id',tryCatch(removeWishlist))

router.post('/addorders/:id',tryCatch(addToOrders))

router.get('/getorder/:id',tryCatch(getOrders))

router.post('/payment/:id',isAuthenticate,tryCatch(createOrder))

router.post('/paymentVerification/:id',tryCatch(paymentVarification))


export default router 