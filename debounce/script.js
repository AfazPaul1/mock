const searchText = document.getElementById("searchText")
let state = {
    searchTerm: "enter a value"
}
searchText.placeholder = state.searchTerm
searchText.addEventListener("input", function(e) {
    console.log(state.searchTerm);

    debouncedSetSearchTerm(e.target.value)
})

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

window.addEventListener("resize", (e) => {
    debouncedLogWindowWidth(e)
})
const logWindowWidth = (e) => {
    console.log(e.target.innerWidth);
}
const debouncedLogWindowWidth = debounce(logWindowWidth, 2000)