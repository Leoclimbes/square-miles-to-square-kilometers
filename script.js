let convertBtn = document.getElementById("convert-btn")
let output = document.getElementById("output")
let input = document.getElementById("miles")



function mathConversion() {
    let inputValue = input.value;
    if(!isNaN(inputValue)){
        let conversion = Number(inputValue) * 2.589999;
        output.innerHTML = `${conversion.toFixed(2)} km²`
    } else {
        return output.innerHTML = "Please enrter a numnber";
    }
}

convertBtn.onclick = mathConversion
