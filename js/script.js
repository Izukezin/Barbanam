var divMain = document.getElementById('main');
var laco = 0;

divMain.onclick = () => {
    switch (laco) {
        case 0:
            laco++;
            console.log(laco);    
            break;
        case 1:
            laco++;
            console.log(laco);
            break;
        case 2:
            laco++;
            console.log(laco);
            ovoQuebrado(divMain);
            break;
        default:
            break;
    }
    

};

function ovoQuebrado(div) {
    div.innerHTML = `
        <div class="personagem">
            <img src="./img/barbanam.png" alt="">
            <div class="personagem-legendas">
                <h1 class="legenda">Barba Nã</h1>
                <p class="paragrafo">pq Shoyas? </p>
            </div>
        </div>
    `;
    console.log('oi');
}