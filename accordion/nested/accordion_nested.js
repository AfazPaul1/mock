    import { recursiveRenderer } from "./recursiveRenderer.js"; 
    const hrPolicies = [
  {
    title: "Employee Handbook",
    content: "General guidelines and policies for all employees.",
    children: [
      {
        title: "Code of Conduct",
        content: "Expectations on professionalism and workplace behavior.",
        children: [
          {
            title: "Dress Code",
            content:
              "Employees must maintain a neat appearance appropriate to their role.",
          },
          {
            title: "Conflict of Interest",
            content:
              "Employees must avoid actions that create a conflict between personal and company interests.",
          }
        ]
      },
      {
        title: "Working Hours",
        content:
          "Policies related to office timings, breaks, and remote work eligibility.",
        children: [
          {
            title: "Office Timings",
            content: "Standard hours: 9 AM – 6 PM, Monday to Friday.",
          },
          {
            title: "Remote Work",
            content:
              "Eligible employees may work remotely up to 2 days per week.",
          }
        ]
      }
    ]
  },
  {
    title: "Leave Policies",
    content:
      "Information about paid leave, sick leave, holiday lists, and special leaves.",
    children: [
      {
        title: "Paid Time Off (PTO)",
        content: "Accrued paid leaves employees can use for vacations.",
        children: [
          {
            title: "Accrual Rate",
            content:
              "Employees earn 1.5 PTO days per month for the first 2 years.",
          },
          {
            title: "Carry Forward",
            content:
              "Up to 6 unused PTO days can be carried into the next calendar year.",
          }
        ]
      },
      {
        title: "Sick Leave",
        content:
          "Paid leave for illness, medical appointments, or hospitalization.",
        children: [
          {
            title: "Documentation",
            content:
              "Medical certificate required for absences exceeding 2 days.",
          }
        ]
      }
    ]
  },

  {
    title: "Compensation & Benefits",
    content: "Salary structure, bonuses, healthcare, and reimbursements.",
    children: [
      {
        title: "Health Insurance",
        content:
          "Coverage details for employees and dependents.",
        children: [
          {
            title: "Coverage",
            content:
              "Includes outpatient, inpatient, dental, and mental health support.",
          },
          {
            title: "Dependents",
            content:
              "Up to 3 dependents can be added to the corporate health plan.",
          }
        ]
      },
      {
        title: "Bonuses",
        content:
          "Rules and criteria for performance bonuses.",
        children: [
          {
            title: "Annual Bonus",
            content:
              "Based on performance review and team OKRs.",
          }
        ]
      }
    ]
  }
];
const accordion = document.getElementById("accordion1")
console.log(recursiveRenderer(hrPolicies));
const data = recursiveRenderer(hrPolicies)
accordion.appendChild(data) 
accordion.addEventListener("click", (e) => {
  const header = e.target.closest('.header')
  
  if(!header) return
  const itemDom = header.parentElement
  const content = itemDom.querySelector(".content")
  //we only close the clicked accordions not every one of its child. this is a hr policies page so its ok to have it not collapsed too. so when they open again they can continue from where they left
  //collapsed parent only to get it out of the way not reset it //they would have just wanted to revist some other topic or refer it
  //this behaviour is not accepatbele in a menu where they would just use it to navigate and stay there. suppose they use panel again after some time they do not want to see the panel explode with options cause its more likely that they wont be visiting a previously visisted one so soon
  const arrow = header.querySelector(".arrow")
  if(itemDom.dataset.open==="true") {
    animateArrow(arrow, false)
    collapse(content, itemDom)
    itemDom.dataset.open = "false"
  } else {
    animateArrow(arrow, true)
    expand(content)  
    itemDom.dataset.open = "true" 
  }
} )
export const collapse = (content, callback, itemDom) => {
    content.style.height = content.scrollHeight + 'px'
    void content.offsetHeight
    content.style.height = "0px"
}
export const expand = (content) => {
    content.style.height = content.scrollHeight + 'px'
    content.addEventListener("transitionend", (e) => {
        content.style.height = 'auto'
    }, {once:true})
}
export function animateArrow(arrow, open) {
  if (!arrow) return;

  if (open) {
    // OPEN — bounce overshoot
    arrow.animate(
      [
        { transform: "rotate(0deg)" },
        { transform: "rotate(150deg)" },
        { transform: "rotate(90deg)" }
      ],
      {
        duration: 250,
        easing: "cubic-bezier(.34,1.56,.64,1)",
        fill: "forwards"
      }
    );
  } else {
    // CLOSE — slight undershoot
    arrow.animate(
      [
        { transform: "rotate(90deg)" },
        { transform: "rotate(-40deg)" },
        { transform: "rotate(0deg)" }
      ],
      {
        duration: 250,
        easing: "cubic-bezier(.34,1.56,.64,1)",
        fill: "forwards"
      }
    );
  }
}
