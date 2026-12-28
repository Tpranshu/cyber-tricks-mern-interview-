import express from "express"
import {getProduct, postProduct, putProduct, deleteProduct, deleteAllProduct, getProductById} from "/crud_logic.js"
const router = express.Router()

const app = express()
const PORT  = 8000


router.get("/product", getProduct)
router.get("/product/:id", getProductById)

router.post("/product", postProduct)
router.put("/product/:id", putProduct)

router.delete("/product/:id", deleteProduct)
router.delete("/product", deleteAllProduct)


export {
    router
}