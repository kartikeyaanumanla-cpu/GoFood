const express = require("express");
const router = express.Router();

router.post('/foodData',(req,res)=>{
    console.log("🔥 /api/foodData HIT");

    try {
        console.log(global.food_items);
        res.send([global.food_items,global.foodCategory])
    } catch (error) {
        console.error(error.message);
        res.send("Server Error")
    }
})

module.exports=router;