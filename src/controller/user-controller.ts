import { RequestHandler } from 'express'
import prisma from '../config/prisma'


export const create: RequestHandler = async (req, res) => {
    const name = req.body.name as string;
    const email = req.body.email as string;
    const username = req.body.username as string
    // console.log("BODY", req.body)
    try {
        const data = await prisma.user.create({
            data: {
                name, email, username
            }
        })
        res.status(200).json(data)
    } catch (error) {
        console.log(error)
        return res.status(500).json(error);
    }
}


export const getData: RequestHandler = async (req, res) => {
    try {
        const data = await prisma.user.findMany() //return an array of user found, otherwise an empty array will be return.
        res.status(200).json(data);
    } catch(err) {
        return res.status(500).json("Internal Server Error")
    }
}

// controller for getting a single user
export const getSingleData: RequestHandler = async (req, res) => {
    const username = req.body.username as string

    try {
        const data = await prisma.user.findUnique({
            where: { username }
        })
        res.status(200).json(data);
    } catch(err) {
        return res.status(500).json("Internal Server Error")
    }
}

export const deleteSingleData: RequestHandler = async (req, res) => {
    const username = req.body.username as string
    try {
        const data = await prisma.user.delete({
            where: { username }
        })
        res.status(200).json(data);
    } catch(err) {
        return res.status(500).json("Internal Server Error")
    }
}

export const updateSingleUser: RequestHandler = async (req, res) => {
    const paramsId = req.params.id as string;
    const name = req.body.name as string;
    const email = req.body.email as string;
    const username = req.body.username as string
    const userId = Number(paramsId)
    try {
        const data = await prisma.user.update({
            where: { id: userId },
            data: { name, email, username }
        })
        res.status(200).json(data);
    } catch(err) {
        return res.status(500).json("Internal Server Error")
    }
}