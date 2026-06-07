const loadData = async() =>{
    const url = `https://openapi.programming-hero.com/api/news/categories`;
    const res = await fetch(url);
    const data = await res.json();
    displayName(data.data);

}

const displayName = names =>{
    console.log(names)
}


loadData();

const createlementItem = document.getElementById('list-item');
createlementItem.classList
