      var input = document.getElementById('inputin')
function greet(value){
  
        console.log(input.value)
        input.value += value
        input.value.slice(0,-1)

}

function calcul(){
    try{
           input.value = eval(input.value)
    }
    catch(Error){
                input.value = ('Error');
                console.log(input.value)
    }
   
}

function delee(){
    input.value = input.value.slice (0,-1)
}

function clearDisplay(){
    input.value =  "";
    console.log(input.value);
    
}