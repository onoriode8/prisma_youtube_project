import { Router } from 'express'

import { create, getData, getSingleData, deleteSingleData, updateSingleUser } from '../controller/user-controller';

const router = Router()

// path => /user/create Method=> POST Does: to create a single user
router.post("/create", create);

// path => /user/ Method=> GET Does: to get all user from db
router.get("/", getData);

//path => /user/:id Method => GET Does: get a single user from db
router.get("/:id", getSingleData)

//path => /user/update/:id Method => PATCH Does: update a single user on db
router.patch("/update/:id", updateSingleUser)

//path => /user/delete Method => DELETE Does: delete a single user from db
router.delete("/delete", deleteSingleData)


export default router;