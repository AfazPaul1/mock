import { createArrowSVG } from "./createArrowSVG.js";
export const recursiveRenderer = (items) => {
    const container = document.createElement('div')
    container.classList.add('accordion')

    items.forEach(item => {
        const section = document.createElement('div')
        section.classList.add('item')
        section.dataset.open = "false"
        const header = document.createElement('div')
        header.classList.add('header')
        const headerText = document.createElement('span')
        headerText.textContent = item.title
        header.appendChild(headerText)
        const content = document.createElement('div')
        const svg = createArrowSVG()
        header.appendChild(svg)
        content.classList.add('content')
        content.textContent = item.content
        section.appendChild(header)
        section.appendChild(content)
        if(item.children?.length) {
            const nested = recursiveRenderer(item.children)
            nested.classList.add("nested")
            content.appendChild(nested)
        }
        container.appendChild(section)
    });
    return container
}
