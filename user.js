import {User} from "/user.model.js"

// logic for signup user ------
const userSignup = async (req, res) => {
    try {
        const { username, email, password } = req.body

        // check all fields --
        if (!username || !email || !password) return res.status(404).json({
            message: "all fields are required"
        })

        // check user model database if user already registered or not --
        const isAlreadyUser = User.findOne({ email })

        if (!isAlreadyUser) return res.status(400).json({
            message: "user already signup"
        })

        // hash the new user password --
        const hashedPassword = await bcrypt.hash(password, 10)

        // stored hashed password in use database --
        const user = await User.create({
            username,
            email,
            password: hashedPassword
        })

        res.status(200).json({
            message: "user created successfully",
            user: user
        })

    } catch (error) {
        res.status(500).json({
            message: "internal serevr error",
            error: error
        })

    }
}


// logic for login user ---------
const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body

        // check all fields --
        if (!username || !email || !password) return res.status(404).json({
            message: "all fields are required"
        })

        // check same user in our database --
        const user = await User.findOne({ email })

        if (!user) return res.status(404).json({
            message: "user not found"
        })

        // check user password --
        const checkPassword = await bcrypt.verify(password, user.password)

        if (!checkPassword) return res.status(400).json({
            message: "password is incorrect"
        })

        // if password is correct then we create token and cookie --
        const token = await jwt.sign({
            id: user._id,
            username: username,
            email: email
        },
            process.env.JWT_SECRET_KEY,
            {
                expireIn: "1d"
            }

        )

        res.cookie("token", token)

        res.status(200).json({
            message: "user login successfully",
            user: user
        })




    } catch (error) {
        res.status(500).json({
            message: "internal serevr error",
            error: error
        })

    }

}

export {
    userLogin,
    userSignup
}