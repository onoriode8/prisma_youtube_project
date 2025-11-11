import express, { Request, Response, NextFunction } from 'express'

import userRoutes from './src/routes/user-route'

const app = express()


app.use(express.json())

app.use("/user", userRoutes);

//handler 404 routes. Page not found.
app.use((req: Request, res: Response, next: NextFunction) => {
    return res.status(404).json("Page not found.")
})

app.listen(5000, () => {
    console.log("App is running.")
})