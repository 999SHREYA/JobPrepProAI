import mongoose from "mongoose";

/**
 * job description schema 
* resume
* self description

* matchScore :  Number
* technical Question :
[{
question: "",
intention: "",
answer: ""
}]

* behavioral question : 
[{
question: "",
intention: "",
answer: ""
}]
* skill gaps :[{
skill:"",
severity:{
type:String,
enum : ["low", "medium", "high"]
}

}]
* preparation plan :[{
day : Number,
focus:String,
tasks:[String]

}]
 */
const technicalQuestionsSchema = new mongoose.Schema({
    question: {
        type: String,
        requried: [true, "Question  is requried"]
    },
    intention: {
        type: String,
        requried: [true, "intention is requried"]
    },
    Answer: {
        type: String,
        requried: [true, "Answer is requried"]
    },

}, {
    _id: false
})

const behavioralQuestionsSchema = new mongoose.Schema({
    question: {
        type: String,
        requried: [true, "Question  is requried"]
    },
    intention: {
        type: String,
        requried: [true, "intention is requried"]
    },
    Answer: {
        type: String,
        requried: [true, "Answer is requried"]
    },

}, {
    _id: false
})

const skillGapSchema = new mongoose.Schema({
    severity: {
        type: String,
        enum: ["low", "medium", "high"], requried: [true, "Severity is requried"]

    },
    skill: {
        type: String,
        requried: [true, "skill is requried"]
    },
    

}, {
    _id: false
})


const preparationPlanSchema = new mongoose.Schema({
    day: {
        type: Number,
        requried: [true, "Day  is requried"]
    },
    focus: {
        type: String,
        requried: [true, "focus is requried"]
    },
    tasks: [{
        type: String,
        requried: [true, "Tasks requried"]
    }],

}, {
    _id: false
})


const interviewReportSchema = new mongoose.Schema({
    jobDescription: {
        type: String,
        requried: [true, "job description is requried"]
    },
    resume: {
        type: String,

    },
    selfDescription: {
        type: String,

    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100
    },
    technicalQuestions: [technicalQuestionsSchema],
    behavioralQuestions: [behavioralQuestionsSchema],
    skillGap: [skillGapSchema],
    preparationPlan: [preparationPlanSchema]
})

export const InterviewReportModel = mongoose.model("InterviewReport", interviewReportSchema)