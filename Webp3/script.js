
function otoslotto() {
    const szamok = [];

    
    while (szamok.length < 5) {
        
        let veletlenSzam = Math.floor(Math.random() * 90) + 1;

        
        if (!szamok.includes(veletlenSzam)) {
            szamok.push(veletlenSzam);
        }
    }

    
    szamok.sort(function(a, b) {
        return a - b;
    });

    
    return szamok;
}


function szamokMutatasa() {
    const nyeroszamok = otoslotto();
    
   
    document.getElementById('eredmeny').textContent = nyeroszamok.join(' - ');
    
    
    console.log("Generált lottószámok:", nyeroszamok);
}