const express=require("express");
const app=express();
const mongoose=require("mongoose")
const Restaurants=require("./models/restaurentmodel")



app.use(express.json());

//mongodb connection
main().catch(err => console.log(err));
async function main() {
    await mongoose.connect("mongodb+srv://ass13db:ass13db@cluster0.l7blczx.mongodb.net/")
    console.log("Conneted")
}

app.post("/",async(req,res)=>{
    try {
        await Restaurants(req.body).save()
        res.json({massage: "resturants added successfully"})
    } catch (error) {
       console.log(error) 
    }
})

app.get("/restaurants",async(req,res)=>{
    try {
        const restaurants=await Restaurants.find()
        res.json(restaurants)
    } catch (error) {
        console.log(error)
    }
})
// get specific fields with _id

app.get('/restaurants/fields', async (req, res) => {
  try {
    const basedonfields = await Restaurants.find({}, 'restaurant_id name borough cuisine');
    res.json(basedonfields);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Get specific fields without _id
app.get('/restaurants/fields/noid', async (req, res) => {
  try {
    const data = await Restaurants.find({}, { restaurant_id: 1, name: 1, borough: 1, cuisine: 1, _id: 0 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get specific fields including zipcode (without _id)
app.get('/restaurants/fields/zipcode', async (req, res) => {
  try {
    const data = await Restaurants.find({}, { restaurant_id: 1, name: 1, borough: 1, 'address.zipcode': 1, _id: 0 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Get all restaurants in Bronx town
app.get('/restaurants/bronx', async (req, res) => {
  try {
    const data = await Restaurants.find({ borough: 'Bronx' });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
})


app.listen(8010,()=>{
    console.log("server running at localhost:8010")
})