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
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
        svg.setAttribute('class', "arrow")
        svg.setAttribute("width", "20")
        svg.setAttribute("height", "20")
        svg.setAttribute("fill", "none");
        svg.setAttribute("stroke", "currentColor");
        svg.setAttribute("stroke-width", "2");
        svg.setAttribute("viewBox", "0 0 24 24");
        const polyline = document.createElementNS("http://www.w3.org/2000/svg", "polyline")
        polyline.setAttribute("points", "6 9 12 15 18 9")
        const content = document.createElement('div')
        svg.appendChild(polyline)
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
