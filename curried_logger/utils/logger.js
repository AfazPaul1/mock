export const makeLogger = ({minLevel="debug", consoleObj=console} = {}) => {
    const levels = {
        "debug": 10,
        "info": 20,
        "notice": 30,
        "warn": 40,
        "error": 50,
        "crit": 60,
        "alert": 70,
        "emerg": 80
    }
    const levelVal = (l) => levels[l.toLowerCase()] ?? 0;
    return (namespace) => (level) => (message, ...rest) => {
        //ok so how do i check that the level passed is valid?
        console.log(levelVal(minLevel));
        const method = consoleObj[level?.toLowerCase()] ? level.toLowerCase() : "log";
        if(levelVal(level) < levelVal(minLevel)) {
            console.log(levelVal(level), "skipped");   
            return
        }
        const time = new Date().toISOString()
            consoleObj[method](` [${time}] [${namespace}] [${level}]`, message, ...rest)
    }
}

const pipe = (...fn) => (x) => fn.reduce( (v, f) => f(v), x)
const addTimeStamp = () => (log) => (
    {
        ...log,
        timeStamp: new Date().toISOString()
    })
const addNamespace = (ns) => (log) => (
    {
        ...log,
        namespace: ns
    }
) 
const toString1 = () => (log) => (
    `[${log.timeStamp}] [${log.namespace}] [${log.level}] ${log.msg}`
)
const transport = (str) => {
    console.log(str);
}
const makeLogger1 = (formatter) => (namespace) => (level) => (msg, ...rest) => {
    const base = {level, msg, ...rest}
    const str = pipe(...formatter.map((fn) => fn(namespace)))(base)
    transport(str)
    
}
const formatters = [addTimeStamp, addNamespace, toString1]
makeLogger1(formatters)("AUTH")("warn")("hi")
