require('dotenv').config()
const app = require('./src/app')
const ConnectDB = require('./src/db/db')

// dotenv.config()

ConnectDB()

app.get('/', (req, res) => {
    res.send('Welcome to FoodieHub Backend!');
});

app.listen(3000, ()=>{
    console.log("Server is running on port 3000.....");
    
})