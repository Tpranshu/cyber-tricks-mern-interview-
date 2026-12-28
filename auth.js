
const authenticationUser = async (req, res) => {
    try {
        const token = req.cookie.token
        if (!token) res.status(404).json({
            message: "token not found"
        })

        // ab is token ko verify krege
        const decode = jwt.verify(token, process.env.JET_SECRET_CODE)

        if (!decode) res.status(401).json({
            message: "token is invaild"
        })
        req.user = decode

        res.status(200).json({
            message: "authentication successfully"

        })




    } catch (error) {

    }

}
export {
    authenticationUser
}