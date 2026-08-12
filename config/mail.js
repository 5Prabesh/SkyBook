const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD
    }
});

//verify transport 
transporter.verify((error, success) => {
    if (error) {
        console.log("Error in Mail server", error)
    }
    else {
        console.log("Mail server ready to send email")
    }
})

module.exports = { transporter };

