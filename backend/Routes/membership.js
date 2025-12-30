const express = require("express")
const router = express.Router();
const MembershipController = require('../Controllers/membership');
const auth = require('../Auth/auth');
const Membership = require("../Modals/membership");
const Member = require("../Modals/member");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;


router.post('/add-membership',auth,MembershipController.addMembership)
router.get('/get-all-membership',auth,MembershipController.getAllMembership)
router.get('/get-membership-by-id/:id',auth,MembershipController.getMembershipById)
router.put('/edit-membership/:id',auth,MembershipController.editMembership)
router.put('/activate-membership/:id',auth,MembershipController.activateMembership)
router.put('/deactivate-membership/:id',auth,MembershipController.deactivateMembership)
router.get('/get-active-memberships',auth,MembershipController.getActiveMemberships)
router.get('/get-inactive-memberships',auth,MembershipController.getInactiveMemberships)
router.get('/get-membership-count',auth,MembershipController.getMembershipCount)
router.get('/search-memberships',auth,MembershipController.searchMemberships)
router.get('/filter-memberships',auth,MembershipController.filterMemberships)
router.delete('/delete-membership/:id',auth,MembershipController.deleteMembership)
router.put('/update-membership/:id',auth,MembershipController.updateMembership)
router.get('/get-membership',auth,MembershipController.getmembership)
module.exports = router;