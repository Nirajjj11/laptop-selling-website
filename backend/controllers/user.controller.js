import User from '../models/models.register.js';
export const  handlePostRegisterUser = async(req,res)=> {
    try {
        
        const {userName, 
            email,
            contact_number,
            city,
            Password,
            ConfirmPassword} = req.body;
        const newUser = new User({
            userName, 
            email,
            contact_number,
            city,
            Password,
            ConfirmPassword
        }) 
        await newUser.save();
        console.log(newUser)
        res.status(201).json({message:"User Account Created", product:newUser})
    }catch(error){
        console.error('Error creating user:', error);
        res.status(500).json({ message: 'Server error.' });
    }
}
export const  handleGetRegisterUser = async(req,res)=>{
    console.log(req.header)
    const result = await User.find({})
    res.json(result)
}