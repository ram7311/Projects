const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());
const Category = require("../db/category");
const {
  addCategory,
  updateCategory,
  deleteCategory,
  getCategories,
  getCategoryById,
} = require("../handlers/category-handler");
const router = express.Router();

router.post("", async (req, res) => {
  console.log("1st post API Impl ", req.body);
  console.log(" post Headers:", req.headers);
  let model = req.body;
  let result = await addCategory(model);
  res.send(result);
});

router.get("", async(req, res) => {
  console.log("get call triggered....");
  let result = await getCategories();
  res.send(result);
});

router.get("/:id", async(req, res) => {
  console.log("get single call triggered....");
  let id = req.params["id"];
  let result = await getCategoryById(id);
  console.log("getCategoryById--> "+result);
  res.send(result);
});

router.put("/:id", async (req, res) => {
  let model = req.body;
  console.log("1st put API Impl ", req.body);
  console.log(" put Headers:", req.headers);
  let id = req.params["id"];
  updateCategory(id, model);
  res.send({ message: "ok - updated" });
});

router.delete("/:id", async (req, res) => {
  let id = req.params["id"];
  deleteCategory(id);
  res.send({ message: "Deleted successfully.." });
});

module.exports = router;