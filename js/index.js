var productNameInput = document.getElementById("ProductName");
var productPriceInput = document.getElementById("ProductPrice");
var productCategoryInput = document.getElementById("ProductCategory");
var productDescriptionInput = document.getElementById("ProductDescription");
var productImageInput = document.getElementById("ProductImage");
var productSearchInput = document.getElementById("ProductSearch");
var addBtnInput = document.getElementById("addBtn");

var products = []

var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");

var demo
var element
var elementInput

var regex ={
    ProductName:{
        x:/^[A-Z][a-z]{2,}$/,
        isValid:false
    },
     ProductPrice:{
        x:/^([1-9][0-9]|100)$/,
        isValid:false
    },
     ProductCategory:{
        x:/^(mobile|tv|screen|laptop)$/,
        isValid:false
    },
     ProductDescription:{
        x:/^.{10,50}$/,
        isValid:false
    },
}

if (localStorage.getItem("productsList") != null){
    products = JSON.parse(localStorage.getItem("productsList"))
    displayProduct(products)
}

function addProduct(){
   

    var product = {
        id:products.length,
        name:productNameInput.value,
        price:productPriceInput.value,
        category:productCategoryInput.value,
        description:productDescriptionInput.value,
        image:productImageInput.files[0]?.name,
     
    }
    
    products.push(product)
    displayProduct(products)

    localStorage.setItem("productsList",JSON.stringify(products))
    clearForm()
    
}

function displayProduct(list){

    var cartona = ''
    for(var i = 0;i<list.length;i++){
        if(productSearchInput.value == ""){
            list[i].newName = null
        }
        cartona += `
        <tr>
                    <th scope="row">${i+1}</th>
                    <td><img src="images/${list[i].image ? list[i].image :"not_found_image.jpg"}" style="width: 50px;" alt=""></td>
                    <td>${list[i].newName ? list[i].newName : list[i].name}</td>
                    <td>${list[i].price}</td>
                    <td>${list[i].category}</td>
                    <td>${list[i].description}</td>
                    <td>
                        <button class="btn btn-danger" onclick="deleteProduct(${list[i].id})"><i class="fa-solid fa-trash"></i>Delete</button>
                        <button class="btn btn-success" onclick="fillUpdateInputs(${list[i].id})"><i class="fa-solid fa-pen-to-square"></i>Update</button>
                    </td>

                </tr>
        `
    }

    document.getElementById("myBody").innerHTML = cartona
    
}
function clearForm(){
    productNameInput.value = ''
    productPriceInput.value = ''
    productCategoryInput.value = ''
    productDescriptionInput.value = ''
    productImageInput.value = ''


}


function deleteProduct(id){

     products.splice(id, 1);
     products.forEach((p, i) => p.id = i);
     displayProduct(products)
     localStorage.setItem("productsList",JSON.stringify(products))
}

function fillUpdateInputs(id){
   demo=id
productNameInput.value = products[id]?.name
productPriceInput.value = products[id]?.price
productDescriptionInput.value = products[id]?.description
productCategoryInput.value= products[id]?.category

addBtn.classList.add("d-none")
updateBtn.classList.replace("d-none","d-block")

}

function updateProduct(){
products[demo].name = productNameInput.value
products[demo].price = productPriceInput.value
products[demo].category = productCategoryInput.value
products[demo].description = productDescriptionInput.value
products[demo].image = productImageInput.files[0]?.name

displayProduct(products)
localStorage.setItem("productsList",JSON.stringify(products))
clearForm()

updateBtn.classList.replace("d-block","d-none")
addBtn.classList.replace("d-none","d-block")

}


function searchProduct(term){
    var searchItems = []
    if(term==""){
        displayProduct(products)
        return;
    }
    for(i=0;i<products.length;i++){
        if(products[i]?.name.toLowerCase().includes(term.toLowerCase())){
           products[i].newName = products[i]?.name.replace(term,`<span class="text-danger">${term}</span>`)
            searchItems.push(products[i])
        }
    }

    displayProduct(searchItems);
    
}

function validateProductInput(element){
    elementInput = element
    
    if(regex[element.id].x.test(element.value)){
        element.classList.add("is-valid")
        element.classList.remove("is-invalid")
        regex[element.id].isValid = true
    }else{
        element.classList.add("is-invalid")
        element.classList.remove("is-valid")
        regex[element.id].isValid = false
    }

    if(element.value == ""){
        element.classList.remove("is-invalid")
        element.classList.remove("is-valid")
    }

    toggleBtn()
}

function toggleBtn(){
    if(regex.ProductName.isValid&&
        regex.ProductPrice.isValid&&
        regex.ProductCategory.isValid&&
        regex.ProductDescription.isValid
    ){
        addBtnInput.disabled = false
    }else{
        addBtnInput.disabled = true

    }

}