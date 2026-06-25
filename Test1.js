const cauHoi = document.getElementById('question');
const nutCo = document.getElementById('btnYes');
const nutHong = document.getElementById('btnNo');
const khungNut = document.getElementById('button-box');

const trang1 = document.getElementById('page1');
const trang2 = document.getElementById('page2');
const trang3 = document.getElementById('page3');
const nutDaXong = document.getElementById('btnDone');

let kíchCỡChữ = 19;
let đệmDọc = 14;
let đệmNgang = 35;

let tileNutHong = 1.0;
let demSoLan = 0; 

// Khi bấm vào nút "Hong:<"
nutHong.addEventListener('click', function() {
    demSoLan++; 
    if (demSoLan === 3) {
        cauHoi.innerText = "Bạn có yêu Híu hom=((((";
        cauHoi.style.color = "#d63031";
    }

    kíchCỡChữ += 4;
    đệmDọc += 3;
    đệmNgang += 8;
    
    nutCo.style.fontSize = kíchCỡChữ + "px";
    nutCo.style.padding = `${đệmDọc}px ${đệmNgang}px`;

    tileNutHong -= 0.2;
    nutHong.style.transform = `scale(${tileNutHong})`;
    if (tileNutHong <= 0.2) {
        nutHong.style.display = 'none';
    }
});

// Khi người dùng chịu bấm vào nút "Cóa"
nutCo.addEventListener('click', function() {
    khungNut.style.display = "none";
    
    cauHoi.innerText = "Ỏooo tui cũm iu bạn lắm á-)))";
    cauHoi.style.color = "#ff4a8d";

    document.body.style.backgroundColor = '#ffb6c1';

    setTimeout(function() {
        alert('Biết ngay mà! Tui cũng yêu bạn nhắm á lị 🥰💕');
        
        trang1.classList.add('hide');
        trang2.classList.remove('hide');

    }, 500); 
});

// Xử lý sự kiện bấm nút bảng giá ở trang 2 (Phân loại gói Free / Có phí)
const cacNutGoi = document.querySelectorAll('.buy-btn');
cacNutGoi.forEach(button => {
    button.addEventListener('click', function() {
        const theCha = this.closest('.price-card');
        const tenGoi = theCha.getAttribute('data-level');
        
        const tieuDeTrang3 = trang3.querySelector('h2');
        const khungChuaAnhTrang3 = trang3.querySelector('.payment-image-container');

        if (tenGoi.includes("Free") || tenGoi.includes("Dùng thử")) {
            alert(`Quý khách đã kích hoạt: \n"${tenGoi}"`);
            
            tieuDeTrang3.innerText = "Ntin cho Híu để trải nghiệm nhé-)";
            tieuDeTrang3.style.color = "#ff4a8d";
            tieuDeTrang3.style.fontSize = "26px";
            khungChuaAnhTrang3.style.display = "none"; 
        } else {
            alert(`Quý khách đã chọn gói: \n"${tenGoi}" \nTiến hành chuyển hướng sang trang thanh toán...`);
            
            tieuDeTrang3.innerText = "Bạn iu thanh toán kèm họ và tên nhóo-)";
            tieuDeTrang3.style.color = "#ff4a8d";
            khungChuaAnhTrang3.style.display = "block"; 
        }
        
        trang2.classList.add('hide');
        trang3.classList.remove('hide');
    });
});

// Lắng nghe nút Đã xong để reload trang quay về ban đầu
nutDaXong.addEventListener('click', function() {
    location.reload();
});
