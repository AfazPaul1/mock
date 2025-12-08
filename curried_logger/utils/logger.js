export const makeLogger = 
(consoleObject = console) => 
    (namespace) => (level) => (message, ...rest) => 
    consoleObject.log(`[${namespace}] [${level}]`, message, rest)