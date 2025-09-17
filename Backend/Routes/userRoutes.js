const express = require('express');
const mongoose = require('mongoose');
const User = require('../models/userModels');

const router = express.Router();

// Create
router.post("/", async (req, res) => {
    const{ name, email, age } = req.body;

    try{
    const userAdded = await User.create({
        name,
        email,
        age,
    }); 
        res.status(201).json(userAdded);
    }
    catch(error){
        console.log(error);
        res.status(400).json({message: error.message});
    }
});


//get
router.get('/', async (req, res) => {
    try{
    const showAll = await User.find();
        res.status(200).json(showAll);
    }
    catch(error){
        console.log(error);
        res.status(500).json({message: error.message});
    }
});


// get single user
router.get('/:id', async (req, res) => {
    const {id} = req.params;
    try{
    const singleUser = await User.findById(id);
        res.status(200).json(singleUser);
    }
    catch(error){
        console.log(error);
        res.status(500).json({message: error.message});
    }
});


// Delete
router.delete('/:id', async (req, res) => {
    const {id} = req.params;
    try{
    const singleUser = await User.findByIdAndDelete(id);
        res.status(200).json(singleUser);
    }
    catch(error){
        console.log(error);
        res.status(500).json({message: error.message});
    }
    console.log('Api is running.');
});

//put / patch
router.patch('/:id', async (req, res) => {
    const {id} = req.params;
    const {name, email, age} = req.body;
    try{
    const updateUser = await User.findByIdAndUpdate(id, req.body, {new:true});
        res.status(200).json(updateUser);
    }
    catch(error){
        console.log(error);
        res.status(500).json({message: error.message});
    }
});

module.exports = router;