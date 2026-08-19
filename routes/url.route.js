const urlController=require('../controllers/url.controller')
const express=require('express')
const router=express.Router()
router
.get("/",urlController.getAllUrls)
router
.post("/shorten",urlController.createShortUrl)
router.get("/:alias",urlController.redirectToOriginalUrl)
module.exports=router