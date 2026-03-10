const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { verifyRole } = require("../middleware/roleMiddleware");

router.get("/", verifyRole("Admin"), userController.getUsers);
router.post("/", verifyRole("Admin"), userController.createUser);
router.put("/:id", verifyRole("Admin"), userController.updateUser);
router.delete("/:id", verifyRole("Admin"), userController.deleteUser);

module.exports = router;