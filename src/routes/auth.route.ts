import express from 'express';
import { registerUser, loginUser, loginAdmin, verifyotp, userprofile, editProfile, allUsers } from '../controllers/auth.controller';
import { isAuthenticated, isAdmin } from '../middlewares/auth';

const router = express.Router();

router.post('/register', registerUser);
router.post("/login", loginUser);
router.post('/admin-login', loginAdmin);
router.post("/verifyotp", verifyotp);
router.get("/me", isAuthenticated, userprofile);
router.put("/edit-profile", isAuthenticated, editProfile);
router.get("/all-users", isAdmin, allUsers);

export default router;
