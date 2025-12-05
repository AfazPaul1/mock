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
    return (
        `
        <div class="item" data-index-number=${i}> 
            <div class="header">
            ${item.question}
            </div>
            <div class="content">
            ${item.answer}
            </div>
        </div>
        `
    )
}).join("")
let previousExpanded = -1
let expandedIndex = -1
const itemsDom = document.querySelectorAll(".item")
accordion.addEventListener("click", (e) => {
    
    
    const header = e.target.closest(".header")
    if(!header) return
    const itemDom = header.parentElement
    
    const clickedIndex = Number(itemDom.dataset.indexNumber)
    previousExpanded = expandedIndex
    if(clickedIndex === expandedIndex) expandedIndex = -1
    else expandedIndex = clickedIndex
    
    itemsDom.forEach((item, i) => {
        const content = item.querySelector(".content")
        if(previousExpanded === i) {
            collapse(content, item)
        } 
        if(expandedIndex === i) {
            
            expand(content)
            item.classList.add("active")
        }
    })
})
export const expand = (content) => {
    content.style.height = content.scrollHeight + 'px'
    content.addEventListener("transitionend", (e) => {
        content.style.height = 'auto'
    }, {once:true})
}
export const collapse = (content, item, callback) => {
    content.style.height = content.scrollHeight + 'px'
    void content.offsetHeight
    content.style.height = "0px"
    content.addEventListener("transitionend", () => {
        item.classList.remove("active")
    })

}