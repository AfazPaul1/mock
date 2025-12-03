const items = [
    {
        question:"How do I book a tour if I already have a voucher?",
        answer:"Your voucher includes a code that can be entered when booking online"
    },
    {
        question:"How do I book a brewery tour?",
        answer:"You can either purchase a physical brewery tour voucher (ideal for gifts)"
    },
    {
        question:"When do you run brewery tours?",
        answer:"We run our tours every Saturday, with a couple of time slot options available. When booking your tour online, you will be shown the available tours."
    }
]
const accordion = document.getElementById("accordion1")
accordion.innerHTML = items.map((item, i) => {
    return `
    <div class="item" data-index=${i}>
        <div class="header">${item.question}</div>
        <div class="content">${item.answer}</div>
    </div>
    `
}).join("")
const itemsDom = document.querySelectorAll(".item")
let expandedIndex = -1
accordion.addEventListener('click', (e) => {
    //console.log(e.target.closest('.header'));
    const header = e.target.closest('.header') 
    if(!header) {
        console.log("not inside header");
        return
    }
    const itemClicked = header.parentElement
    const itemClickedIdx = Number(itemClicked.dataset.index)
    if(itemClickedIdx === expandedIndex) expandedIndex = -1
    else expandedIndex = itemClickedIdx
    //console.log(itemsDom);
    
    itemsDom.forEach((item, idx) => {
        const header = item.querySelector(".header")
        const content = item.querySelector(".content")
        if(idx === expandedIndex) {
            expand(content, item)
        } 
        else if(item.classList.contains("active")) {
            collapse(content, item)
        } 
    }) 
})
function expand(content, item) {
    //if (item.classList.contains("active")) return;
    item.classList.add("active")
    content.style.height = content.scrollHeight + "px"
    content.addEventListener("transitionend", (e) => {
        content.style.height = 'auto'
    }, {once:true})
}
function collapse(content, item){ 
    console.log("collapse runs");
    content.style.height = content.scrollHeight + "px"
    void content.offsetHeight
    //item.classList.remove("active")
    content.style.height = "0px"
    content.addEventListener("transitionend", () => {
        item.classList.remove("active");
    }, { once: true });
}