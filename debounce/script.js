    const searchText = document.getElementById("searchText")

    const fn = () => {
        console.log("hello");
    }
    const debounce = function (fn, d) {
        let timer;
        return function () {
            clearTimeout(timer)
            timer = setTimeout(fn, d)   
        }
    }
    const debounced_fn = debounce(fn, 2000)
    searchText.addEventListener("input", debounced_fn)