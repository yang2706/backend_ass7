const {
    AttendanceRecord,
    Student
}=require("../models");



// POST /attendance

exports.markAttendance = async(req,res)=>{

    try{

        const {
            studentId,
            classId,
            date
        }=req.query;


        const record =
        await AttendanceRecord.create({

            StudentId:studentId,
            ClassId:classId,
            date:date,
            status:"Present"

        });


        res.json(record);


    }catch(error){

        res.status(500)
        .json({
            message:error.message
        });

    }

};





// GET /attendance

exports.getAttendance = async(req,res)=>{

    try{

        const {
            studentId,
            date
        }=req.query;


        const record =
        await AttendanceRecord.findOne({

            where:{
                StudentId:studentId,
                date:date
            }

        });


        res.json(record);


    }catch(error){

        res.status(500)
        .json({
            message:error.message
        });

    }

};






// GET /classes/:id/attendance

exports.getClassAttendance =
async(req,res)=>{


    try{


        const records =
        await AttendanceRecord.findAll({

            where:{
                ClassId:req.params.id
            },


            include:[
                Student
            ]

        });



        res.json(records);



    }catch(error){

        res.status(500)
        .json({
            message:error.message
        });

    }


};







// GET /students/:id/attendance

exports.getStudentSummary =
async(req,res)=>{


    try{


        const records =
        await AttendanceRecord.findAll({

            where:{
                StudentId:req.params.id
            }

        });



        const present =
        records.filter(
            r=>r.status==="Present"
        ).length;



        const absent =
        records.filter(
            r=>r.status==="Absent"
        ).length;



        res.json({

            total:records.length,
            present,
            absent

        });



    }catch(error){

        res.status(500)
        .json({
            message:error.message
        });

    }

};