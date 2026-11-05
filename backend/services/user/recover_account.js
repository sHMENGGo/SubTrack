const jwt = require('jsonwebtoken')
const { recover_account_email } = require('../../utils/code_mailer')
const is_production = process.env.NODE_ENV === 'production'
const bcrypt = require('bcrypt')

async function recover(req, res, prisma) {
   const { email } = req.body

	if(!email) return res.status(400).json({ message: 'Email is required.' })
	if(typeof email !== 'string' || email.trim().length === 0) return res.status(400).json({ message: 'Invalid email.' })  

	try {
		const user = await prisma.user.findFirst({ where: { email: email } })
		if(!user) return res.status(400).json({ message: 'This email is not registered.' })  
		const email_db = user.email
      
		const code = Math.floor(100000 + Math.random() * 900000).toString() // 6 digits
		const verification_token_forgot = jwt.sign({ email_db, code }, process.env.JWT_SECRET, { expiresIn: '10m' })
		
		res.cookie('verification_token_forgot', verification_token_forgot, {
         httpOnly: true,
         maxAge: 10 * 60 * 1000, // 10 min
         sameSite: is_production ? 'none' : 'lax',
			secure: is_production
      })
		await recover_account_email({email: email_db, code})

      res.json({ email: email_db, message: 'Verification code sent.' })
   } catch (err) {
      console.error(err)
      res.status(500).json({ message: 'Failed to send verification code.' })
   }
}

async function recover_verify(req, res, prisma) {
   const { email, code, password } = req.body
   const verification_token_forgot = req.cookies.verification_token_forgot

   if(!verification_token_forgot) return res.status(400).json({ message: 'No code sent.' })
   if(typeof code !== 'string' || code.trim().length === 0) return res.status(400).json({ message: 'Invalid code.' })  
   if(typeof password !== 'string' || password.trim().length === 0) return res.status(400).json({ message: 'Invalid password.' })  
   if(typeof email !== 'string' || email.trim().length === 0) return res.status(400).json({ message: 'Invalid email.' })  

   try {
      const password_hash = await bcrypt.hash(password, 11)
      const decoded = jwt.verify(verification_token_forgot, process.env.JWT_SECRET)
      if(decoded.code === code){
         await prisma.user.update({
            where: { email: decoded.email_db },
            data: { password: password_hash, }
         })

         res.clearCookie('verification_token_forgot', {
            httpOnly: true,
            sameSite: is_production ? 'none' : 'lax',
            secure: is_production
         })

         return res.status(201).json({ message: 'Password updated successfully.' })

      } else { return res.status(400).json({ message: 'Invalid code.' }) }
   } catch (error) {
      console.log(error)
      return res.status(500).json({ message: 'Error updating password.' })
   }
}

module.exports = { recover, recover_verify }