import bycrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { db } from '../libs/dbConnect.js';

const collection = db.collection('users');


export const signup = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        const query = {
            $or: [{ email }, { username }],
        };
        const existingUser = await collection.findOne(query);
        if (existingUser) {
            return next({
                status: 422,
                message: 'Email or Username is already registered.',
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = {
            username,
            email,
            password: hashedPassword,
            avatar: 'https://g.codewithnathan.com/default-user.png',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
    } catch (error) {
        next({ status: 500, error });
    }

    const {insertId} = await collection.insertOne(user);
    const token = jwt.sign({id: insertId}, process.env.AUTH_SECRET);
    user._id = insertId;

    const {password:pass, updatedAt, createdAt, ...rest} =user;

    res.cookie('taskly_token', token, {httpOnly:true})
    .status(200)
    .json(rest);

}

export const signin = async (req, res, next) =>{
    const {email, password} = req.body;
    try{
        const validUser = await collection.findOne({email});

        if(!validUser){
            return next({status:404, message: 'User not found!'});
        }
        const validPassword = await bycrypt.compare(password, validUser.password);
        if (!validPassword){
            return next({status:401, message: 'Wrong password!'});
        }
        const token = jwt.sign({id: validUser._id}, process.env.AUTH_SECRET);
        const {password: pass, updatedAt, createdAt, ...rest} = validUser;

        res
        .cookie('taskly_token', token, {httpOnly:true})
        .status(200)
        .json(rest);
    }catch(error){
        next({status:500, error});
    }
};

export const signOut = async (req, res, next)=>{
    try{
        res.clearCookie('taskly_token');
        res.status(200).json({message: 'Sign out sucessful'});

    } catch(error){
        next({status:500});
    }
};