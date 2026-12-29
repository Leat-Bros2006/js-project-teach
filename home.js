// ================ Popular Products ================
let productBox = document.getElementById("product_box")
let searchProduct = document.getElementById("search_product")
let loading = document.getElementById("loading")
let load_error = document.getElementById("load_error")

let allProducts = []

const rednerProduct = (products) => {
    let toHTML = products.map((item) => {
        return `
            <div class="box">
                <div class="box-image">
                    <img src="${item.image}" alt="">
                </div>
                <div class="box-title">
                    <h5>${item.title}</h5>
                    <div class="btn-price">
                        <p class="ptice">$${item.price}</p>
                        <div class="btn">
                            <button class="btn-same">View Detail</button>
                        </div>
                    </div>
                </div>
            </div>
        `
    }).join("")
    productBox.innerHTML = toHTML;
}

const fetchDataFromApi = async () => {

    loading.innerHTML = `<p style="height: 100vh;">Loading...</p>`

    try {
        let response = await fetch("https://fakestoreapi.com/products")
        allProducts = await response.json()
        rednerProduct(allProducts)
    } catch (error) {
        load_error.innerHTML = `<p style="height: 100vh;">Something went wrong</p>`
    } finally {
        loading.style.display = "none"
    }
}

// earch product
searchProduct.addEventListener("input", () => {
    const searchTerm = searchProduct.value.toLowerCase()

    const filterProducts = allProducts.filter((items) => {
        return items.title.toLowerCase().includes(searchTerm)
    })

    rednerProduct(filterProducts)
})

fetchDataFromApi()

// ============== Form ==============
let productForm = document.getElementById("product_form")
let errorForm = document.getElementById("error_form")
let productTable = document.getElementById("product_table")

let productsForm = []

productForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // get elements
    let id = document.getElementById("id")
    let name = document.getElementById("name")
    let price = document.getElementById("price")
    let msg = document.getElementById("msg")

    let valueId = id.value.trim()
    let valueName = name.value.trim()
    let valuePrice = price.value.trim()
    let valueSmg = msg.value.trim()

    if (valueId === "" || valueName === "" || valuePrice === "" || valueSmg === "") {
        errorForm.innerHTML = `<p>Please input form</p>`
        return;
    }

    let formProduct = {
        id: valueId,
        name: valueName,
        price: valuePrice,
        msg: valueSmg
    }

    productsForm.push(formProduct)

    renderTable()
})

function renderTable(){
    let resultTabl = productsForm.map((item) =>{
        return `
            <tr>
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>$${item.price}</td>
                <td>${item.msg}</td>
                <td>
                    <button>Edit</button>
                    <button>Delete</button>
                </td>
            </tr>
        `
    }).join("")

    productTable.innerHTML = resultTabl
}


