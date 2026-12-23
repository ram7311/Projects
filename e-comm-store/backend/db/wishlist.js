const mongoose = require("mongoose");
const wishListSchema = new mongoose.Schema({

  userId: {type: Schema.Types.ObjectId, ref:'users'},
  productId: Array(String)


});

const WishList = mongoose.model("wishList",wishListSchema);
module.exports = WishList;