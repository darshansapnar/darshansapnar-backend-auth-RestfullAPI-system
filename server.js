import "dotenv/config"
import app from "./src/app.js"
import connectDB from "./src/common/config/db.js";

const start = async () => {
    //connect to db
    await connectDB()
    app.listen(PORT, () => {
        console.log('Server is running at ${PORT} in ${process.env.NODE_ENV} MODE')
    })
}

start().catch((err)=>{
    console.error("Failede to start server", err)
    process.exit(1);
})

const PORT = process.env.PORT || 5000