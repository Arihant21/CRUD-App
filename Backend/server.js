const express = require('express');
const app = express();
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const cors = require('cors');

app.use(cors({ origin: "http://localhost:3000" }));

const userRoutes = require('./Routes/userRoutes');

app.use(express.json());
app.use( '/api/users', userRoutes);

mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log('Connected to MongoDB Successfully');
  app.listen(process.env.PORT || 4000, (err)=> {
    if(err) console.log(err); 
    console.log('running successfully at', process.env.PORT);
  } );
})
   .catch((error) => {
    console.log('error', error); });  

