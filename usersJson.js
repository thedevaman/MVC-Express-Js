import express from 'express'
import usersData from './users.json' with {type:'json'}

const app = express();

app.get("/",(req,res)=>{
    // console.log(usersData)
    res.send(usersData)
})

app.get("/users/:id",(req,res)=>{
    const id = req.params.id
    let filterData = usersData.filter((user)=>user.id == id)
    res.send(filterData)
})

app.get("/username/:name",(req,res)=>{
    const name = req.params.name
    let filterData = usersData.filter((user)=>user.name.toLowerCase() == name.toLowerCase())
    res.send(filterData)
})


app.listen(3200)