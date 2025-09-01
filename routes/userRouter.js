const express = require('express')
const {newUser, getUser, getAllUsers, updateUser, deleteUser} = require('../controllers/userController')
const router = express.Router()

router.post('/user', newUser)
router.get('/users', getAllUsers)
router.get('/user/:id', getUser)
router.patch('/user/:id', updateUser)
router.delete('/user/:id', deleteUser)
module.exports = router