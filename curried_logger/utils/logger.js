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