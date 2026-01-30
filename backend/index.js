import express from 'express'
import {connectDB} from './connection.js'
import userRouter from './routes/route.product.js'
import productRoutes from './routes/productRoutes.js';
import userRegister from './routes/userRegister.js'

import cors from 'cors'

const PORT = 4000
const app= express()

const url="mongodb://localhost:27017/TestNiraj"
connectDB(url)

// const cors = require('cors');
app.use(cors({ origin: 'http://localhost:3000' }));             // error or not i don't  know

app.use(express.json())

app.use('/',userRouter)
app.use('/products', productRoutes);
app.use('/register', userRegister);


app.listen(PORT,()=>{
    console.log(`Example app listening on port http://localhost:${PORT} !`)
})