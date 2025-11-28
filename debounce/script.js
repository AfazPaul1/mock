const searchText = document.getElementById("searchText")
searchText.addEventListener("input", function(e) {
    console.log(state.searchTerm);
    debouncedSetSearchTerm(e.target.value)
})
let state = {
    searchTerm: ""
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

