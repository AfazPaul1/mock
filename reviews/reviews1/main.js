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

let currentItem = 0
const render = (index, btn) => {
    console.log(btn);
    
    let item = reviews[index]
    
    avatar.onload = () => {
        nameVal.textContent = item.name
        job.textContent = item.job
        text.textContent = item.text
        if(btn) {
            btn.disabled = false
            btn.classList.remove("loading")
        }
    }
    avatar.src = item.img
}
render(currentItem)
prevBtn.addEventListener("click", () => {
    e.target.classList.add("loading")
    currentItem = currentItem ===  0 ? reviews.length-1 : currentItem-1;
    render(currentItem, e.target)
})
nextBtn.addEventListener("click", (e) => {
    e.target.classList.add("loading")
    e.target.disabled = true
    currentItem = currentItem === reviews.length-1 ? 0 : currentItem+1;
    render(currentItem, e.target)
})