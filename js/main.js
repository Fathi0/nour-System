    var productNameInput = document.getElementById("productNameInput")
var productPriceInput = document.getElementById("productPriceInput")
var productCategoryInput = document.getElementById("productCategoryInput")
var productDescrptionInput = document.getElementById("productDescrptionInput")
var productList =[];
var searchNameInput= document.getElementById("searchNameInput")
var searchCategoryInput= document.getElementById("searchCategoryInput")
var updateBtn = document.getElementById("updateBtn")
var addBtn = document.getElementById("addBtn")
var indexUpdate = 0
if(localStorage.getItem("products")!=null){
    productList = JSON.parse(localStorage.getItem("products"))
    displayData()
}
function addProduct(){
if(validationName()==true && validationPrice()==true && validationCategory()==true &&validationDescrption()==true   ){
        var product={
        name:productNameInput.value
        ,price:productPriceInput.value
        ,category:productCategoryInput.value
        ,descration:productDescrptionInput.value
        
    }
productList.push(product)
localStorage.setItem("products",JSON.stringify(productList))
displayData()
clearForm()
   console.log(productList);
}else{

}
   
}
function clearForm(){
       
   productNameInput.value =""
   productPriceInput.value =""
   productCategoryInput.value =""
   productDescrptionInput.value =""
}
function displayData(){
    var cartona  = ""
    for(var i=0; i<productList.length ; i++ ){
        cartona +=`  <tr>
                        <td>${productList[i].name}</td>
                        <td>${productList[i].price}</td>
                        <td>${productList[i].category}</td>
                        <td>${productList[i].descration}</td>
                        <td class="d-flex gap-3 align-items-center justify-content-center">
                        <button class="btn btn-outline-warning "onclick="(setData(${i}))" >update</button>
                        <button class="btn btn-outline-danger" onclick="deleteProduct(${i})" >delete</button>
                    </td>
                    </tr>`
    }
    document.getElementById("tableBody").innerHTML = cartona
}
function deleteProduct(productNumber){
    productList.splice(productNumber,1)
    localStorage.setItem("products",JSON.stringify(productList))
    displayData()
}
function saerchNameProduct(){
    var term = searchNameInput.value
        var cartona  = ""
    for(var i=0; i<productList.length ; i++ ){
        if(productList[i].name.toLocaleLowerCase().includes(term.toLocaleLowerCase())){
        cartona +=`  <tr>
                        <td>${productList[i].name}</td>
                        <td>${productList[i].price}</td>
                        <td>${productList[i].category}</td>
                        <td>${productList[i].descration}</td>
                        <td class="d-flex gap-3 align-items-center justify-content-center">
                        <button class="btn btn-outline-warning">update</button>
                        <button class="btn btn-outline-danger" onclick="deleteProduct(${i})" >delete</button>
                    </td>
                    </tr>`
        }

    }
    document.getElementById("tableBody").innerHTML = cartona
}

function setData(index){
    indexUpdate = index
   var cuerntPrduct = productList[index]
   productNameInput.value = cuerntPrduct.name;
   productPriceInput.value = cuerntPrduct.price;
   productCategoryInput.value = cuerntPrduct.category;
   productDescrptionInput.value = cuerntPrduct.descration;
   updateBtn.classList.remove("d-none")
   addBtn.classList.add("d-none")
}
function updateProduct(){
     var product={
        name:productNameInput.value
        ,price:productPriceInput.value
        ,category:productCategoryInput.value
        ,descration:productDescrptionInput.value
        
    }
    productList.splice(indexUpdate,1,product)
    displayData()
    localStorage.setItem("products",JSON.stringify(productList))
       updateBtn.classList.add("d-none")
   addBtn.classList.remove("d-none")
}


function validationName(){
    var alertName = document.getElementById("alertName")
    var text = productNameInput.value
    var regexName = /^[A-zا-ي1-9(0) ]{2,20}$/
    if(regexName.test(text)==true){
        productNameInput.classList.remove("is-invalid")
        productNameInput.classList.add("is-valid")
         alertName.classList.add("d-none")
         return true
    }else{
        
        productNameInput.classList.remove("is-valid")
        productNameInput.classList.add("is-invalid")
        alertName.classList.remove("d-none")
        return false

    }
    
    
}
function validationPrice(){
    var alertPrice = document.getElementById("alertPrice")
    var text = productPriceInput.value
    var regexPrice = /^[1-9(0)]{1,8}$/
    if(regexPrice.test(text)==true){
        productPriceInput.classList.remove("is-invalid")
        productPriceInput.classList.add("is-valid")
         alertPrice.classList.add("d-none")
         return true
    }else{
        
        productPriceInput.classList.remove("is-valid")
        productPriceInput.classList.add("is-invalid")
        alertPrice.classList.remove("d-none")
        return false

    }
    
    
}
function validationCategory(){
    var alertCategory = document.getElementById("alertCategory")
    var text = productCategoryInput.value
    var regexCategory = /^[A-zا-ي1-9(0) ]{2,20}$/
    if(regexCategory.test(text)==true){
        productCategoryInput.classList.remove("is-invalid")
        productCategoryInput.classList.add("is-valid")
         alertCategory.classList.add("d-none")
         return true
    }else{
        
        productCategoryInput.classList.remove("is-valid")
        productCategoryInput.classList.add("is-invalid")
        alertCategory.classList.remove("d-none")
        return false

    }
    
    
}
function validationDescrption(){
    var alertDescrption = document.getElementById("alertDescrption")
    var text = productDescrptionInput.value
    var regexDescrption = /^[A-zا-ي1-9(0) ]{2,20}$/
    if(regexDescrption.test(text)==true){
        productDescrptionInput.classList.remove("is-invalid")
        productDescrptionInput.classList.add("is-valid")
         alertDescrption.classList.add("d-none")
         return true
    }else{
        
        productDescrptionInput.classList.remove("is-valid")
        productDescrptionInput.classList.add("is-invalid")
        alertDescrption.classList.remove("d-none")
        return false

    }
    
    
}