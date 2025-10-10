const getGoods = () => {
    const links = document.querySelectorAll('.navigation-link')

    const getData = () => {
        fetch('https://wildbertest-default-rtdb.europe-west1.firebasedatabase.app/db.json')
            .then((res) => res.json())
            .then((data) => {
                localStorage.setItem('goods', JSON.stringify(data))
                console.log(localStorage)
                console.log(data);
            })
    }

    links.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault()
            getData()
        })
    })



    // localStorage.setItem('goods', JSON.stringify([1, 2, 3, 4, 5]))

    // const goods = JSON.parse(localStorage.getItem('goods'))
    // console.log(goods)

    // localStorage.removeItem('goods')
    // console.log(localStorage)

}

getGoods()