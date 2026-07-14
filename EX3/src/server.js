const express = require("express");

const sequelize = require("./database");

require("./models");


const app = express();


app.use(express.json());


app.use(
require("./routes/attendance")
);



sequelize.sync()
.then(()=>{


    app.listen(3000,()=>{

        console.log(
        "Server running on port 3000"
        );

    });


})
.catch(error=>{

    console.log(error);

});