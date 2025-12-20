const reviews = [
  {
    id: 1,
    name: 'susan smith',
    job: 'web developer',
    img: 'https://www.course-api.com/images/people/person-1.jpeg',
    text: "I'm baby meggings twee health goth +1. Bicycle rights tumeric chartreuse before they sold out chambray pop-up. Shaman humblebrag pickled coloring book salvia hoodie, cold-pressed four dollar toast everyday carry",
  },
  {
    id: 2,
    name: 'anna johnson',
    job: 'web designer',
    img: 'https://www.course-api.com/images/people/person-2.jpeg',
    text: 'Helvetica artisan kinfolk thundercats lumbersexual blue bottle. Disrupt glossier gastropub deep v vice franzen hell of brooklyn twee enamel pin fashion axe.photo booth jean shorts artisan narwhal.',
  },
  {
    id: 3,
    name: 'peter jones',
    job: 'intern',
    img: 'https://www.course-api.com/images/people/person-4.jpeg',
    text: 'Sriracha literally flexitarian irony, vape marfa unicorn. Glossier tattooed 8-bit, fixie waistcoat offal activated charcoal slow-carb marfa hell of pabst raclette post-ironic jianbing swag.',
  },
  {
    id: 4,
    name: 'bill anderson',
    job: 'the boss',
    img: 'https://www.course-api.com/images/people/person-3.jpeg',
    text: 'Edison bulb put a bird on it humblebrag, marfa pok pok heirloom fashion axe cray stumptown venmo actually seitan. VHS farm-to-table schlitz, edison bulb pop-up 3 wolf moon tote bag street art shabby chic. ',
  },
]
const avatar = document.querySelector(".avatar")
const nameVal = document.querySelector(".name")
const job = document.querySelector(".job")
const text = document.querySelector(".text")
const prevBtn = document.querySelector(".prev")
const nextBtn = document.querySelector(".next")

let currentItem = 0;
const setLoading = (btn, loading) => {
    btn.disabled = loading
    btn.classList.toggle("loading", loading)
}
const render = (idx, btn) => {
    const item = reviews[idx]
    if(btn) setLoading(btn, true)
    avatar.onload = () => {
        job.textContent = item.job;
        nameVal.textContent = item.name;
        text.textContent = item.text
        if(btn) setLoading(btn, false)
    }
    avatar.src = item.img;
}
render(currentItem)
prevBtn.addEventListener( "click", (e) => {
    currentItem = currentItem === 0? reviews.length-1 : currentItem-1;
    render(currentItem, e.target)
})
nextBtn.addEventListener( "click", (e) => {
    currentItem = currentItem === reviews.length-1?  0: currentItem+1;
    render(currentItem, e.target)
})
const ul = document.getElementById("sidebarContent")
reviews.forEach((item, index) => {
  const li = document.createElement("li")
  li.textContent= item.name
  li.dataset.index = index
  ul.appendChild(li)
})
const burger = document.getElementById("toggle-sidebar")
const sidebar = document.querySelector(".sidebar")
burger.addEventListener("click", (e) => {
    sidebar.classList.add("active")
})
const closeSidebar = document.getElementById("close-sidebar")
closeSidebar.addEventListener("click", (e) => {
  sidebar.classList.remove("active")
})
let activeli = ul.querySelector('[data-index="0"]')
activeli.classList.add("active")
ul.addEventListener("click", (e) => {
  const li = e.target.closest("li")
  if(!li) return;
  if(activeli) activeli.classList.remove("active")
  activeli = li
  activeli.classList.add("active")
  currentItem = Number(li.dataset.index)
  render(currentItem)
  sidebar.classList.remove("active")
})