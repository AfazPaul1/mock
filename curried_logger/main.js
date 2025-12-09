import { makeLogger } from "./utils/logger.js";
const authModule = () => {
    const auth = makeLogger({minLevel: "warn"})("Auth")
    const authWarn = auth("Warn")
    const authInfo = auth("notice")
    const authDebug = auth("debug")
    const user = "Afaz"
    authInfo(`logged in user is ${user}`)
    authWarn("reset password")
    authDebug("debug error")
}
authModule()
const paymentsModule = () => {
    const payment = makeLogger({minLevel: "info"})("Payment")
    const paymentWarn = payment("Warn")
    const paymentInfo = payment("Info")
    const paymentMethod = "UPI"
    paymentInfo(`${paymentMethod} payment failed.`)
}
paymentsModule()
// logger.js:16 40
// logger.js:19 30 'skipped'
// logger.js:16 40
// logger.js:25 [Auth] [Warn] reset password
// (anonymous) @ logger.js:25
// authModule @ main.js:9
// (anonymous) @ main.js:12
// logger.js:16 40
// logger.js:19 10 'skipped'
// logger.js:16 20
// logger.js:25 [Payment] [Info] UPI payment failed.
