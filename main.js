let data = [
    {
        'rasm': 'https://picsum.photos/id/237/200/300' ,
        'title': 'Salloha',
        'text' : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi eum molestias corrupti provident odio eligendi totam numquam officia saepe dignissimos.',
        'link' : 'Tugma'
    },
    {
        'rasm': 'https://picsum.photos/seed/picsum/200/300' ,
        'title': 'Salloha1',
        'text' : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi eum molestias corrupti provident odio eligendi totam numquam officia saepe dignissimos.',
        'link' : 'Tugma'
    },
    {
        'rasm': 'https://picsum.photos/200/300?grayscale' ,
        'title': 'Salloha2',
        'text' : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi eum molestias corrupti provident odio eligendi totam numquam officia saepe dignissimos.',
        'link' : 'Tugma'
    },
    {
        'rasm': 'https://picsum.photos/200/300/?blur' ,
        'title': 'Salloha3',
        'text' : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi eum molestias corrupti provident odio eligendi totam numquam officia saepe dignissimos.',
        'link' : 'Tugma'
    },
    {
        'rasm': 'https://picsum.photos/id/870/200/300?grayscale&blur=2' ,
        'title': 'Salloha4',
        'text' : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi eum molestias corrupti provident odio eligendi totam numquam officia saepe dignissimos.',
        'link' : 'Tugma'
    },
    {
        'rasm': 'https://picsum.photos/200/300/?blur=2' ,
        'title': 'Salloha5',
        'text' : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi eum molestias corrupti provident odio eligendi totam numquam officia saepe dignissimos.',
        'link' : 'Tugma'
    },
]

data.forEach(datas => {
    let box = document.createElement('div')
    box.classList.add('box')
    box.innerHTML = `
    <img src="${datas.url}"/>
    <h1>${datas.title}</h1>
    <p>${datas.text}</p>
    <button>${datas.link}</button>
    `
    document.querySelector('.wrap').append(box)
})
