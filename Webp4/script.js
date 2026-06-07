
function fullStack(frontendSzoveg, backendSzoveg) {
   
    if (!frontendSzoveg.trim() || !backendSzoveg.trim()) {
        return [];
    }

    const frontendTomb = frontendSzoveg.split(';');
    const backendTomb = backendSzoveg.split(';');

    const frontendTisztitott = frontendTomb.map(nev => nev.trim());
    const backendTisztitott = backendTomb.map(nev => nev.trim());

    
    const kozosFejlesztok = frontendTisztitott.filter(nev => backendTisztitott.includes(nev));

  
    return kozosFejlesztok;
}


function keresesInditasa() {
   
    const frontendBejovo = document.getElementById('frontend').value;
    const backendBejovo = document.getElementById('backend').value;

   
    const eredmenyTomb = fullStack(frontendBejovo, backendBejovo);

    
    const eredmenyKijelzo = document.getElementById('eredmeny');
    
    if (eredmenyTomb.length === 0) {
        eredmenyKijelzo.textContent = "Nincs olyan fejlesztő, aki mindkét területhez ért. []";
        eredmenyKijelzo.style.color = "#c0392b"; 
    } else {
        eredmenyKijelzo.textContent = "['" + eredmenyTomb.join("', '") + "']";
        eredmenyKijelzo.style.color = "#27ae60"; 
    }
}