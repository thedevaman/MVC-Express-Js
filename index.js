import express from 'express'
import { handleUser } from './controller/usercontroller.js'
const app = express()

app.set('view engine','ejs')
app.get('/',(req,res)=>{

const users = ['Anil','Akash','Aman'];
let data = `<ul>`;

for(let i=0; i<users.length; i++)
{
    data += `<li><a href="/user/${users[i]}">${users[i]}</a></li>`
    // console.log(users[i]);
}
data += `</ul>`

res.send(data)


})

app.get('/user/:name',(req,res)=>{
const name = req.params.name;
res.send(`This is User <b>${name}</b>`)
})


app.get('/users',handleUser)




app.listen(3200)