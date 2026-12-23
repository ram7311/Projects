const Brand = require("../db/brand");

// create functions to do CRUD on DB
async function addBrand(model) {
  let brand = new Brand({
    name: model.name,
  });
  await brand.save();
  return brand.toObject();
}

async function getBrands() {
  let brands = await Brand.find();
  console.log("getBrands: called");
  return brands.map((m) => m.toObject());
}

async function getBrandById(id) {
  let brand = await Brand.findById(id);
  console.log("getBrandById: called");
  return brand.toObject();
}

async function updateBrand(id, model) {
  await Brand.findOneAndUpdate({ _id: id }, model);
  console.log("updateBrand: called");
}

async function deleteBrand(id) {
  await Brand.findOneAndDelete(id);
  console.log("deleteBrand: called");
}

module.exports={addBrand, getBrandById, getBrands,updateBrand,deleteBrand}