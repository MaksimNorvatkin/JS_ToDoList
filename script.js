let myForm = document.forms.toDoForm;
let list = document.querySelector('.list');
let btn = document.querySelector('.clear');
let newButton = document.querySelector('.btn-outline-primary');
const decreaseBtn = document.getElementById('decrease-font');
const increaseBtn = document.getElementById('increase-font');

myForm.addEventListener('submit', function() {
    event.preventDefault();

    let title = myForm.title.value;
    if (title.trim()) {
        let li = document.createElement('li');
        li.className = 'list-group-item item';
        li.innerHTML = `<span>${title}</span>`;
        list.append(li);
    }

    myForm.reset();
})

btn.addEventListener('click', function() {
    list.innerHTML = '';
})

list.addEventListener('click', function(event) {
    let target = event.target;
    let item = target.closest('.item');
    if (!item) return; 
    let allDoneItems = document.querySelectorAll('.item.done');
    allDoneItems.forEach(doneItem => {
        doneItem.classList.remove('done');
    });
    item.classList.add('done');
});

list.addEventListener('click', function() {
    if (event.target.tagName === 'SPAN') {
        if (event.target.classList.contains('strikethrough')) {
            event.target.classList.remove('strikethrough');
        } else {
            event.target.classList.add('strikethrough');
        }
    }
});

newButton.addEventListener('click', function() {
    let doneItems = document.querySelectorAll('.item.done');
    
    if (doneItems.length > 0) {
        const tempMsg = document.createElement('div');
        tempMsg.textContent = 'Удаление...';
        tempMsg.style.cssText = `
            background: #d4edda;
            color: #155724;
            padding: 10px;
            margin: 10px 0;
            border-radius: 5px;
            opacity: 1;
            transition: opacity 0.5s;
        `;
        
        list.parentElement.insertBefore(tempMsg, list);

        doneItems.forEach(item => {
            item.remove();
        });
        tempMsg.textContent = 'Задача удалена!';
        setTimeout(() => {
            tempMsg.style.opacity = '0';
            setTimeout(() => tempMsg.remove(), 500);
        }, 1500);
        
    } else {
        const errorMsg = document.createElement('div');
        errorMsg.textContent = 'Выберите элемент!';
        errorMsg.style.cssText = `
            background: #f8d7da;
            color: #721c24;
            padding: 10px;
            margin: 10px 0;
            border-radius: 5px;
            opacity: 1;
            transition: opacity 0.5s;
        `;
        
        list.parentElement.insertBefore(errorMsg, list);
        
        setTimeout(() => {
            errorMsg.style.opacity = '0';
            setTimeout(() => errorMsg.remove(), 500);
        }, 2000);
    }
});

let globalFontSize = 16;

decreaseBtn.addEventListener('click', function() {
    globalFontSize = Math.max(12, globalFontSize - 2);
    updateAllFontSizes();
});

increaseBtn.addEventListener('click', function() {
    globalFontSize = Math.min(36, globalFontSize + 2);
    updateAllFontSizes();
});

function updateAllFontSizes() {
    const allSpans = document.querySelectorAll('.item span');
    
    allSpans.forEach(span => {
        span.style.fontSize = `${globalFontSize}px`;
    });
}

