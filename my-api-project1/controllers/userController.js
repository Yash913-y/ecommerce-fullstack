const User = require('../models/User');

exports.bulkInsert = async (req,res)=>{
    try{
 const users = await User.insertMany(req.body);
 res.json({users});
}catch(err){
    next(err);
}
};

exports.getUsers = async (req,res)=>{
 const page = parseInt(req.query.page) || 1;
 const limit = 5;

 const users = await User.find()
  .skip((page-1)*limit)
  .limit(limit);

 res.json(users);
};

exports.updateUser = async (req,res)=>{
 const user = await User.findByIdAndUpdate(req.params.id, req.body,{new:true});
 res.json(user);
};

exports.deleteUser = async (req,res)=>{
 await User.findByIdAndDelete(req.params.id);
 res.json({msg:"Deleted"});
};
