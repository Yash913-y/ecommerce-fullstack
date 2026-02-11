const User = require('../models/User');

class UserRepository {

 async create(data){
   return await User.create(data);
 }

 async bulkInsert(data){
   return await User.insertMany(data);
 }

 async findAll(page,limit){
   return await User.find()
     .skip((page-1)*limit)
     .limit(limit);
 }

 async update(id,data){
   return await User.findByIdAndUpdate(id,data,{new:true});
 }

 async delete(id){
   return await User.findByIdAndDelete(id);
 }

}

module.exports = new UserRepository();
