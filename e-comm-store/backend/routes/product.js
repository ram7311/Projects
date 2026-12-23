const express = require("express");
const { addProduct, updateProduct, getProduct, getAllProducts, deleteProduct } = require("../handlers/product-handler");
const router = express.Router();

router.post("",async(req,res)=>{
let model = req.body;
console.log("prod id called ---> ");
let product = await addProduct(model);
res.send(product);
});

router.put("/:id",async(req,res)=>{
    let model=req.body;
    let id = req.params["id"];
    await updateProduct(id,model);
    res.send({message:"product updated...."});
});

router.get("/:id",async(req,res)=>{
    let id = req.params["id"];
    let product = await getProduct(id);
    res.send(product);
});

router.get("",async(req,res)=>{
    let products = await getAllProducts();
    res.send(products);
});

router.delete("/:id",async(req,res)=>{
    let id = req.params["id"];
    await deleteProduct(id);
    res.send({message:"product deleted...."});
});

module.exports = router;