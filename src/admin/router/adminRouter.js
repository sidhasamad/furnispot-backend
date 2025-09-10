import express from 'express'
import { tryCatch } from '../../../utilis/tryCatch.js'
import { addProducts, deleteProduct, editProduct } from '../controller/productController/productController.js'
import { getProducts, getProductsId } from '../controller/getContorller/getController.js'
import { blockAndUnblockUser, getAllUser, getSpecificcart, getUserId, removeUser } from '../controller/adminUserList/adminUserController.js'
import { handleTotalOrders, handleTotalRevenue, handleTotalUsers, totalProductsPurchased } from '../controller/adminDashboard/adminDashboard.js'
// import { isAdmin } from '../controller/middleware/adminLogin.js'
import upload from '../controller/middleware/upload.js'


const Adminrouter =express.Router()

Adminrouter.post('/addproducts',upload.single('image'), tryCatch(addProducts)) 

Adminrouter.put("/editproduct/:id",tryCatch(editProduct))

Adminrouter.delete("/deleteproduct",tryCatch(deleteProduct)) 

Adminrouter.get('/getproducts',tryCatch(getProducts))

Adminrouter.get('/productsdetails/:id',tryCatch(getProductsId))

Adminrouter.get('/getUsers',tryCatch(getAllUser))

Adminrouter.get('/getUserById/:id',tryCatch(getUserId))

Adminrouter.delete('/deleteUser/:id',tryCatch(removeUser))

Adminrouter.put('/blockandunblock/:id',tryCatch(blockAndUnblockUser))

//dashboard
Adminrouter.get('/totalproductpurchased',tryCatch(totalProductsPurchased))

Adminrouter.get('/totalrevenue',tryCatch(handleTotalRevenue))

Adminrouter.get('/getusercount',tryCatch(handleTotalUsers))

Adminrouter.get('/specificCart/:id',tryCatch(getSpecificcart))

Adminrouter.get('/totalorders',tryCatch(handleTotalOrders))


export default Adminrouter