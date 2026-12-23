const Category = require("../db/category");

async function addCategory(model) {
  let category = new Category({
    name: model.name,
  });
  await category.save(); 
  return category.toObject();
}
async function getCategories(){
   let categories = await Category.find();
   console.log("get all categories-->",categories);
   return categories.map((m)=>m.toObject());
}

async function getCategoryById(id){
  let category = await Category.findById(id);
  console.log("get single category-->",category);
  return category.toObject();
}

async function updateCategory(id, model) {
  await Category.findOneAndUpdate({ _id: id }, model);
}

async function deleteCategory(id) {
  await Category.findOneAndDelete(id);
}

module.exports = { addCategory, updateCategory, deleteCategory, getCategories, getCategoryById };
