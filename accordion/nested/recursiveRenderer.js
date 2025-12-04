export const recursiveRenderer = (items) => {
    const container = document.createElement('div')
    container.classList.add('accordion')

    items.forEach(item => {
        const section = document.createElement('div')
        section.classList.add('item')
        const header = document.createElement('div')
        header.classList.add('header')
        const content = document.createElement('div')
        content.classList.add('content')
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