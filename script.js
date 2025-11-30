const headingElement = document.getElementById('main-heading');
if (headingElement) {
    headingElement.textContent = "Welcome to the DOM World!";
}

const paragraphElements = document.getElementsByTagName('p');
for (let i = 0; i < paragraphElements.length; i++) {
    paragraphElements[i].style.color = 'blue';
}

const containerElement = document.querySelector('.container');
if (containerElement) {
    containerElement.style.backgroundColor = 'yellow';
}