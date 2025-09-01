// import our models
const userModel = require('../models/userModel')

// CREATE USER
exports.newUser = async (req, res) => {
    try {
        const { fullName, age, isMarried, gender, email, password } = req.body

        // check if user already exists
        const existingUser = await userModel.findOne({ email: email.toLowerCase() })
        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            })
        }

        const createUser = await userModel.create({
            fullName,
            age,
            isMarried,
            gender,
            email: email.toLowerCase(),
            password
        })

        res.status(201).json({
            message: "User created successfully",
            data: createUser
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

// GET ALL USERS
exports.getAllUsers = async (req, res) => {
    try {
        const users = await userModel.find()
        res.status(200).json({
            message: "All users below",
            total: users.length,
            data: users
        })
    } catch (error) {
        res.status(500).json({
            message: "Error getting all users: " + error.message
        })
    }
}

// GET SINGLE USER
exports.getUser = async (req, res) => {
    try {
        const { id } = req.params
        const user = await userModel.findById(id)

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        res.status(200).json({
            message: "User found",
            data: user
        })
    } catch (error) {
        res.status(500).json({
            message: "Error getting user: " + error.message
        })
    }
}

// UPDATE USER
exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params
        const updates = req.body

        const user = await userModel.findById(id)
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "At least one field is required for update"
            })
        }

        const updatedUser = await userModel.findByIdAndUpdate(id, updates, { new: true })

        res.status(200).json({
            message: "User updated successfully",
            data: updatedUser
        })
    } catch (error) {
        res.status(500).json({
            message: "Error updating user: " + error.message
        })
    }
}

// delete user
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params
        const user = await userModel.findById(id)

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        await userModel.findByIdAndDelete(id)
        res.status(200).json({
            message: "User deleted successfully"
        })
    } catch (error) {
        res.status(500).json({
            message: "Error deleting user: " + error.message
        })
    }
}
