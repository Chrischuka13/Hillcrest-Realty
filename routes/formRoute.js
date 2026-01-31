const express = require("express")
const router = express.Router()
const Hillcrest_user = require("../models/HillcrestUserForm")

router.post("/", async(req, res) =>{
    try {
        const { name, address, zip, email, phone } = req.body
        if (!name || !email || !phone) {
            res.status(400).json({message: "Please enter vital credentials", success: false})
        }
        const hillcrestUser = await Hillcrest_user.create({
            name, address, zip, email, phone
        })
        return res.status(201).json({
            success: true,
            data: hillcrestUser
        })

    } catch (error) {
        console.error("failed to send credentials", error)
        res.status(500).json({
            message: "failed to send"
        });
    }
})

router.post("/contact", async(req, res) =>{
    try {
        const {name, address, zip, email, phone} = req.body
        if (!name || !email || !phone) {
            res.status(400).json({message: "Please enter vital credentials", success: true})
        }

        const hillcrestUser = await Hillcrest_user.create({
            name, address, zip, email, phone
        })
        return res.status(201).json({
            success: true,
            data: hillcrestUser
        })
        
    } catch (error) {
        console.error("failed to send credentials", error)
        res.status(500).json({
            message: "failed to send"
        });
    }
})

router.post("/services/valuation", async(req, res) => {
    try {
        // const valuation = req.params.valuation
        const {name, address, zip, email, phone} = req.body
        if (!name || !email || !phone) {
            res.status(400).json({message: "Please enter vital credentials", success: true})
        }

        const hillcrestUser = await Hillcrest_user.create({
            name, address, zip, email, phone
        })
        return res.status(201).json({
            success: true,
            data: hillcrestUser
        })

    } catch (error) {
        console.error("failed to send credentials", error)
        res.status(500).json({
            message: "failed to send"
        });
    }
})

module.exports = router