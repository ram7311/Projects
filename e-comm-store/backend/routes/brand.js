const express = require('express');
const { addBrand, getBrands, getBrandById, updateBrand, deleteBrand } = require('../handlers/brand-handler');
const router = express.Router();

// implement CRUD API's

router.post("", async(req,res)=>{
    let model = req.body;
    console.log("brand post call triggered ",model);
    let brand = await addBrand(model);
    res.send(brand);
});

router.get("",async(req,res)=>{
    console.log("brand get call triggered ");
   let brands = await getBrands();
   res.send(brands);
});

router.get("/:id",async(req,res)=>{
    let id = req.params["id"];
    console.log("brand get BY ID call triggered ",id);
    let brand = await getBrandById(id);
    res.send(brand);
});

router.put("/:id", async(req,res)=>{
    let id = req.params["id"];
    let model = req.body;
    console.log("brand put call triggered ",model);
    await updateBrand(id, model);
    res.send({message:"Brand updated.."});
});

router.delete("/:id",async(req,res)=>{
    let id = req.params["id"];
    console.log("brand delete call triggered ",id);
    await deleteBrand(id);
    res.send({message:"Brand deleted.."});
});

module.exports = router;