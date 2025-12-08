import { makeLogger } from "./utils/logger.js";
const authModule = () => {
    const auth = makeLogger()("Auth")
    const authWarn = auth("Warn")
    const authInfo = auth("Info")
    const user = "Afaz"
    authInfo(`logged in user is ${user}`)
}
authModule()
const paymentsModule = () => {
    const payment = makeLogger()("Payment")
    const paymentWarn = payment("Warn")
    const paymentInfo = payment("Info")
    const paymentMethod = "UPI"
    paymentInfo(`${paymentMethod} payment failed.`)
}
paymentsModule()