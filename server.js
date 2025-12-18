require("dotenv").config();
const connectDB = require("./src/config/db");


(async () => {
    try {
        await connectDB();
        const app = require("./src/app");

        
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    }catch (err) {
        console.error("Server not started. DB connection failed.");
    }

})();



