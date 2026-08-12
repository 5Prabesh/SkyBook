const crypto = require('crypto')

const generateOTPHash = (otp) => {
    return crypto
    .createHash('sha256')
    .update(otp)
    .digest('hex')
}

module.exports = {generateOTPHash};
