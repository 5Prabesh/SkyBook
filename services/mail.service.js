const {transporter} = require('../config/mail');

const sendOTPMail = async(email,otp) => {
    await transporter.sendMail({
        from : process.env.EMAIL, 
        to: email, 
        subject:'Password reset otp',
        html:`
        <div>
        <p>Password reset otp</p>
        <p>${otp}</p>
        </div>
        `
    })
}

module.exports = sendOTPMail;
