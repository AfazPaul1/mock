export const recursiveRenderer = (items) => {
    const container = document.createElement('div')
    container.classList.add('accordion')

    items.forEach(item => {
        const section = document.createElement('div')
        section.classList.add('item')
        section.dataset.open = "false"
        const header = document.createElement('div')
        header.classList.add('header')
        header.textContent = item.title
        const content = document.createElement('div')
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
