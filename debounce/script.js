const searchText = document.getElementById("searchText")
searchText.addEventListener("input", function (e) {
    debounced_fn(e)   
})
const fn = function (e) {
    console.log("hello", e.target.value);
}
const debounce = function (fn, d) {
    let timer;
    return function (e) {
        clearTimeout(timer)
        timer = setTimeout(function () { //if i pass e here it'll shadow the outer e function recieves
            fn(e)
        }, d)   
    }
}
const debounced_fn = debounce(fn, 2000)
