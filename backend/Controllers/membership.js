const e = require('express');
const Membership = require('../Modals/membership');



exports.addMembership = async (req, res) => {
    try {
        const { months, price } = req.body;
        const memberShip = await Membership.findOne({ gym: req.gym._id, months });
        if (memberShip) {
            memberShip.price = price;
            await memberShip.save();
            res.status(200).json({
                message: " Updated Successfully"
            })
        } else {
            const nuwMembership = new Membership({ price, months, gym: req.gym._id });
            await nuwMembership.save();
            res.status(201).json({
                message: "Added Successfully",
                data:nuwMembership
            })
        }
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        })
    }
}


exports.getmembership = async (req, res) => {
    try {
        const loggedInId = req.gym._id;
        const memberships = await Membership.find({ gym: loggedInId });
        res.status(200).json({
            message:"Membership Fetched Successfully",
            memberships : memberships
        })

    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        })
    }
}

exports.deleteMembership = async (req, res) => {
    try {
        const { id } = req.params;  
        const membership = await Membership.findByIdAndDelete(id);
        if (!membership) {
            return res.status(404).json({
                error: "Membership not found"
            });
        }
        res.status(200).json({
            message: "Membership deleted successfully"
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        });
    }
}   
exports.updateMembership = async (req, res) => {
    try {
        const { id } = req.params;
        const { months, price } = req.body;
        const membership = await Membership.findByIdAndUpdate(id, { months, price }, { new: true });
        if (!membership) {
            return res.status(404).json({
                error: "Membership not found"
            });
        }
        res.status(200).json({
            message: "Membership updated successfully",
            data: membership
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        });
    }
}

exports.getMembershipById = async (req, res) => {
    try {
        const { id } = req.params;
        const membership = await Membership.findById(id);
        if (!membership) {
            return res.status(404).json({
                error: "Membership not found"
            });
        }
        res.status(200).json({
            message: "Membership fetched successfully",
            data: membership
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        });
    }
}   
exports.editMembership = async (req, res) => {
    try {
        const { id } = req.params;
        const { months, price } = req.body;
        const membership = await Membership.findByIdAndUpdate(id, { months, price }, { new: true });
        if (!membership) {
            return res.status(404).json({
                error: "Membership not found"
            });
        }
        res.status(200).json({
            message: "Membership updated successfully",
            data: membership
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        });
    }
}
exports.activateMembership = async (req, res) => {
    try {
        const { id } = req.params;
        const membership = await Membership.findByIdAndUpdate(id, { isActive: true }, { new: true });
        if (!membership) {
            return res.status(404).json({
                error: "Membership not found"
            });
        }
        res.status(200).json({
            message: "Membership activated successfully",
            data: membership
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        });
    }
}
exports.deactivateMembership = async (req, res) => {
    try {
        const { id } = req.params;
        const membership = await Membership.findByIdAndUpdate(id, { isActive: false }, { new: true });
        if (!membership) {
            return res.status(404).json({
                error: "Membership not found"
            });
        }
        res.status(200).json({
            message: "Membership deactivated successfully",
            data: membership
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        });
    }
}   
exports.getAllMembership = async (req, res) => {
    try {
        const memberships = await Membership.find({ gym: req.gym._id });    
        res.status(200).json({
            message: "Memberships fetched successfully",
            data: memberships
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({  
            error: "Server Error"
        });
    }   
}

exports.getActiveMemberships = async (req, res) => {
    try {
        const memberships = await Membership.find({ gym: req.gym._id, isActive: true });
        res.status(200).json({
            message: "Active Memberships fetched successfully",
            data: memberships
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        });
    }
}
exports.getInactiveMemberships = async (req, res) => {
    try {
        const memberships = await Membership.find({ gym: req.gym._id, isActive: false });
        res.status(200).json({
            message: "Inactive Memberships fetched successfully",
            data: memberships
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        });
    }
}
exports.getMembershipCount = async (req, res) => {
    try {
        const count = await Membership.countDocuments({ gym: req.gym._id });
        res.status(200).json({
            message: "Membership count fetched successfully",
            data: count
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        });
    }
}
exports.searchMemberships = async (req, res) => {
    try {
        const { query } = req.query;
        const memberships = await Membership.find({
            gym: req.gym._id,
            $or: [
                { name: { $regex: query, $options: "i" } },
                { description: { $regex: query, $options: "i" } }
            ]
        });
        res.status(200).json({
            message: "Memberships searched successfully",
            data: memberships
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        });
    }
}
exports.filterMemberships = async (req, res) => {
    try {
        const { isActive } = req.query;
        const memberships = await Membership.find({ gym: req.gym._id, isActive: isActive === "true" });
        res.status(200).json({
            message: "Memberships filtered successfully",
            data: memberships
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        });
    }
}
exports.deleteMembership = async (req, res) => {
    try {
        const { id } = req.params;
        const membership = await Membership.findByIdAndDelete(id);
        if (!membership) {
            return res.status(404).json({
                error: "Membership not found"
            });
        }
        res.status(200).json({
            message: "Membership deleted successfully",
            data: membership
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        });
    }
}
exports.updateMembership = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, duration } = req.body;
        const membership = await Membership.findByIdAndUpdate(id, {
            name,
            description,
            price,
            duration
        }, { new: true });
        if (!membership) {
            return res.status(404).json({
                error: "Membership not found"
            });
        }
        res.status(200).json({
            message: "Membership updated successfully",
            data: membership
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        });
    }
}
exports.getMembershipById = async (req, res) => {
    try {
        const { id } = req.params; 
        const membership = await Membership.findById(id);
        if (!membership) {
            return res.status(404).json({
                error: "Membership not found"
            });
        }
        res.status(200).json({
            message: "Membership fetched successfully",
            data: membership
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        });
    }
}
exports.editMembership = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, duration } = req.body;
        const membership = await Membership.findByIdAndUpdate(id, {
            name,
            description,
            price,
            duration
        }, { new: true });
        if (!membership) {
            return res.status(404).json({
                error: "Membership not found"
            });
        }
        res.status(200).json({
            message: "Membership edited successfully",
            data: membership
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        });
    }
}
