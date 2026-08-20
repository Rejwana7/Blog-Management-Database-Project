import User from "../models/user.js";

import { hashPassword,comparePassword} from "../utils/hashpassword.js";

import { isValidEmail, isNotEmpty} from "../utils/validators.js";

export async function UserRegistration(firstname, lastname, email, password){
    if(!isNotEmpty(firstname)){
        console.log("First name is required");
        return null;
    }
        
   // Validate email
 if (!isValidEmail(email)) {
        console.log("Invalid email");
        return null;
    }

    // Validate password
    if (!isNotEmpty(password)) {
        console.log("Password is required");
        return null;
    }


    // Check existing email
    const existingUser = await User.findOne({where: { email} });

    if (existingUser) {
        console.log("Email already exists");
        return null;
    }  
    
    // Hash password
    const hashedPassword = await hashPassword(password);


    // Create user
    const user = await User.create({
        firstname,
        lastname,
        email,
        password: hashedPassword
    });


    console.log("User registered successfully");

    return user;
}


//login


export async function loginUser( email, password) {

    const user = await User.findOne({where: {email }});


    // User doesn't exist
    if (!user) {
        console.log("Invalid email or password");
        return null;
    }


    // Check active status
    if (!user.isActive) {
        console.log("User is deactivated");
        return null;

    }  
    
   // Compare password
    const passwordMatched = await comparePassword(
        password,
        user.password
    );


    if (!passwordMatched) {
        console.log("Invalid email or password");
        return null;
    }


    console.log("Login successful");

    return user;
} 