const searchText = document.getElementById("searchText")
let state = {
    searchTerm: "enter a value"
}
searchText.placeholder = state.searchTerm
searchText.addEventListener("input", function(e) {
    debouncedSetLocalStorage(e.target.value)
})
const setLocalStorage = (value) => {
    const key = "searchTerm"
    const list = JSON.parse(localStorage.getItem(key)) || []
    list.push(value)
    if(list.length > 5) {
        list = list.slice(1)
    }
    localStorage.setItem(key, JSON.stringify(list))
}
const setSearchTerm = (value) => {
    state.searchTerm = value
}
const debounce = (fn, d) => {
    let timer;
    return (val) => {
        clearTimeout(timer)
        timer =  setTimeout(() => {
            fn(val)
        }, d)
    }
}
const debouncedSetSearchTerm = debounce(setSearchTerm, 2000)
const debouncedSetLocalStorage = debounce(setLocalStorage, 2000)
window.addEventListener("resize", (e) => {
    debouncedLogWindowWidth(e)
})
const logWindowWidth = (e) => {
    console.log(e.target.innerWidth);
}
const debouncedLogWindowWidth = debounce(logWindowWidth, 2000)