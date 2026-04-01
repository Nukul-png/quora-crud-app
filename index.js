const express=require("express");
const app=express();
app.set("view engine","ejs");
const path=require("path");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
const { v4: uuidv4 } = require("uuid");
app.use(express.static(path.join(__dirname, "public")));
const methodOverride=require("method-override");
app.use(methodOverride("_method"));
let posts=[
    {
        id:uuidv4(),
        userName:"Nukul Shandilya",
        content:"Full Stack Developer"
    },
    {
        id:uuidv4(),
        userName:"Suman",
        content:"Doing MBBS"
    },
    {
        id:uuidv4(),
        userName:"Aman",
        content:"He Loves coding"
    }
]
app.get("/",(req,res)=>{
    res.send("Hey everyone");
})


app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
})

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
})

app.post("/posts",(req,res)=>{
    let {userName,content}=req.body;
    const newUser={
        id:uuidv4(),
        userName,
        content
    }
    posts.push(newUser);
    res.redirect("/posts");
});

//view one post
app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>p.id===id);
    res.render("show.ejs",{post})
})
app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
    posts=posts.filter((p)=>p.id!==id);
    res.redirect("/posts");
});

// update route

app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>p.id===id);
    res.render("edit.ejs",{post});
});

app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let {userName,content}=req.body;
    let post=posts.find((p)=>p.id===id);
    post.userName=userName;
    post.content=content;
    res.redirect("/posts");
});


app.listen(8000,(req,res)=>{
    console.log("app running at port 8000");
});