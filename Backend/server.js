require('dotenv').config()
const app = require('./src/app')
const ConnectDB = require('./src/db/db')
// const cartRoutes = require("./routes/cartRoutes");

// dotenv.config()

ConnectDB()

app.get('/', (req, res) => {
    res.send('Welcome to FoodieHub Backend!');
});

app.listen(process.env.PORT, ()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
    
})