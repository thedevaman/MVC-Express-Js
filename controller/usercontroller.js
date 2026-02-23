import { userList } from "../model/userModel.js";


export  function handleUser(req,res){
   const usersData = userList()
    res.render('users',{users:usersData});

}
