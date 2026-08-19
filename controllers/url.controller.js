const urlModel = require("../models/url.model");

const Url=require('../models/url.model.js')
function generateAlias(length=6){
     const characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        let alias="";
        for(let i=0;i<length;i++){
            alias+=characters.charAt(
              Math.floor ( Math.random()*characters.length)
            )
        }
return alias

}
const getAllUrls=async(req,res)=>{
    const urls=await Url.find().sort( {createdAt: -1 })
    res.render('index',
        {
            urls,
            error:null,
            success:null
            
        }
    )
}
const createShortUrl=async(req,res)=>{
    try{
        const{originalUrl,alias}=req.body
        if(!originalUrl){
            const urls = await Url.find().sort({ createdAt: -1 });
            returnres.render("index",
            { urls,
                error:"please enter url",
                success:null
            }
            )
        }
        let finalAlias=alias?.trim()
        if(!finalAlias){
            finalAlias=generateAlias()
            while(await Url.findOne({alias:finalAlias})){
                finalAlias=generateAlias()
            }
        }
        const existingUrl=await Url.findOne({alias:finalAlias})
        if(existingUrl){
            const urls = await Url.find().sort({ createdAt: -1 });
           return res.render("index",{
                
                urls,
                error:"this alias alredy exist try another one ",
                success:null
            })
        }
        await Url.create({
            originalUrl,
            alias:finalAlias
        })
        const urls = await Url.find().sort({ createdAt: -1 });
        res.render("index",{
            urls,
            error:null,
            success:`Short URL created successfully: /${finalAlias}`
        })

    }catch(error){
        const urls = await Url.find().sort({ createdAt: -1 });

        return res.status(500).render("index", {
            urls,
            error: "Something went wrong. Please try again.",
            success: null})


    }
}
const redirectToOriginalUrl=async(req,res)=>{
    try{
        const{alias}=req.params
        const url=await Url.findOne({alias})
        if(!url){
            res.status(404).render("404")
        }
        res.redirect(url.originalUrl)
    }
    catch(error){
        console.error(error)
        res.status(500).send("Internal Server Error");

    }
}
module.exports={
    getAllUrls,
    createShortUrl,
    redirectToOriginalUrl
}