const boxes = Array.from(document.querySelectorAll('.box'));

boxes.forEach(box => {
    const label = box.querySelector('.label');
    const content = box.querySelector('.content');

    label.addEventListener('click', () => {
        const isActive = box.classList.contains('active');
        
        boxes.forEach(box => {
            box.classList.remove('active');
            box.querySelector('.content').style.maxHeight = null;
        })
        
        if (!isActive) {
            box.classList.add('active');
            content.style.maxHeight = content.scrollHeight + 'px';
        }
    });
});

