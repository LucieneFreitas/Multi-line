// script.js
const flexContainer = document.getElementById('flex-container');
const codeOutput = document.getElementById('code-output');
const itemCountSlider = document.getElementById('item-count');
const itemCountValue = document.getElementById('item-count-value');
const containerWidthSlider = document.getElementById('container-width');
const containerWidthValue = document.getElementById('container-width-value');
const currentWrap = document.getElementById('current-wrap');
const currentAlign = document.getElementById('current-align');
const lineCount = document.getElementById('line-count');
const crossAxisGuide = document.getElementById('cross-axis-guide');
const mainAxisGuide = document.getElementById('main-axis-guide');

let currentWrapValue = 'nowrap';
let currentAlignValue = 'stretch';
let itemCount = 8;
let containerWidth = 500;

// Inicialização
function init() {
    createFlexItems();
    setupEventListeners();
    updateVisualization();
    updateCodeDisplay();
}

// Cria os itens flex
function createFlexItems() {
    flexContainer.innerHTML = '';
    for (let i = 1; i <= itemCount; i++) {
        const item = document.createElement('div');
        item.className = 'flex-item';
        item.textContent = `Item ${i}`;
        item.style.width = `${80 + (i % 3) * 30}px`; // Larguras variadas
        flexContainer.appendChild(item);
    }
}

// Configura event listeners
function setupEventListeners() {
    // Botões flex-wrap
    document.querySelectorAll('.wrap-btn').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.wrap-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            currentWrapValue = this.id;
            updateVisualization();
            updateCodeDisplay();
        });
    });

    // Botões align-content
    document.querySelectorAll('.align-btn').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.align-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            currentAlignValue = this.id;
            updateVisualization();
            updateCodeDisplay();
        });
    });

    // Slider número de itens
    itemCountSlider.addEventListener('input', function() {
        itemCount = parseInt(this.value);
        itemCountValue.textContent = `${itemCount} itens`;
        createFlexItems();
        updateVisualization();
        updateCodeDisplay();
    });

    // Slider largura do container
    containerWidthSlider.addEventListener('input', function() {
        containerWidth = parseInt(this.value);
        containerWidthValue.textContent = `${containerWidth}px`;
        flexContainer.style.width = `${containerWidth}px`;
        updateVisualization();
        updateCodeDisplay();
    });
}

// Atualiza a visualização
function updateVisualization() {
    // Aplica flex-wrap
    flexContainer.style.flexWrap = currentWrapValue;
    currentWrap.textContent = currentWrapValue;

    // Aplica align-content (só funciona com wrap)
    if (currentWrapValue !== 'nowrap') {
        flexContainer.style.alignContent = currentAlignValue;
        crossAxisGuide.classList.add('active');
    } else {
        flexContainer.style.alignContent = 'stretch';
        crossAxisGuide.classList.remove('active');
    }
    
    mainAxisGuide.classList.add('active');
    currentAlign.textContent = currentAlignValue;

    // Calcula e exibe número de linhas
    updateLineCount();
    
    // Mostra guias visuais das linhas
    showLineGuides();
}

// Calcula e exibe o número de linhas
function updateLineCount() {
    const items = flexContainer.children;
    if (items.length === 0) {
        lineCount.textContent = '0 linhas';
        return;
    }

    if (currentWrapValue === 'nowrap') {
        lineCount.textContent = '1 linha';
        return;
    }

    // Estimativa simples do número de linhas baseado na largura
    const containerWidth = flexContainer.clientWidth;
    let currentLineWidth = 0;
    let lines = 1;

    for (let item of items) {
        const itemWidth = item.offsetWidth + 10; // + margin
        if (currentLineWidth + itemWidth > containerWidth) {
            lines++;
            currentLineWidth = itemWidth;
        } else {
            currentLineWidth += itemWidth;
        }
    }

    lineCount.textContent = `${lines} ${lines === 1 ? 'linha' : 'linhas'}`;
}

// Mostra guias visuais para as linhas
function showLineGuides() {
    // Remove guias antigas
    document.querySelectorAll('.line-indicator').forEach(guide => guide.remove());

    if (currentWrapValue === 'nowrap') return;

    const items = Array.from(flexContainer.children);
    if (items.length === 0) return;

    const containerRect = flexContainer.getBoundingClientRect();
    let currentTop = items[0].offsetTop;
    let currentLineHeight = 0;
    let lineItems = [];

    // Agrupa itens por linha
    for (let item of items) {
        if (item.offsetTop === currentTop) {
            lineItems.push(item);
            currentLineHeight = Math.max(currentLineHeight, item.offsetHeight);
        } else {
            // Cria guia para a linha anterior
            createLineGuide(lineItems, currentLineHeight, containerRect);
            
            // Nova linha
            lineItems = [item];
            currentTop = item.offsetTop;
            currentLineHeight = item.offsetHeight;
        }
    }

    // Cria guia para a última linha
    if (lineItems.length > 0) {
        createLineGuide(lineItems, currentLineHeight, containerRect);
    }
}

// Cria uma guia visual para uma linha
function createLineGuide(lineItems, lineHeight, containerRect) {
    if (lineItems.length === 0) return;

    const firstItem = lineItems[0];
    const lastItem = lineItems[lineItems.length - 1];
    
    const guide = document.createElement('div');
    guide.className = 'line-indicator active';
    
    guide.style.left = `${firstItem.offsetLeft - 5}px`;
    guide.style.top = `${firstItem.offsetTop - 5}px`;
    guide.style.width = `${lastItem.offsetLeft + lastItem.offsetWidth - firstItem.offsetLeft + 10}px`;
    guide.style.height = `${lineHeight + 10}px`;
    
    flexContainer.appendChild(guide);
}

// Atualiza o display de código
function updateCodeDisplay() {
    let code = `.flex-container {\n    display: flex;\n    flex-wrap: ${currentWrapValue};`;
    
    if (currentWrapValue !== 'nowrap') {
        code += `\n    align-content: ${currentAlignValue};`;
        
        // Comentário explicativo
        switch(currentAlignValue) {
            case 'stretch':
                code += '\n    /* Linhas esticam para preencher o espaço */';
                break;
            case 'flex-start':
                code += '\n    /* Linhas agrupadas no início */';
                break;
            case 'flex-end':
                code += '\n    /* Linhas agrupadas no final */';
                break;
            case 'center':
                code += '\n    /* Linhas centralizadas */';
                break;
            case 'space-between':
                code += '\n    /* Espaço igual entre linhas */';
                break;
            case 'space-around':
                code += '\n    /* Espaço ao redor das linhas */';
                break;
        }
    } else {
        code += '\n    /* align-content não funciona com nowrap */';
    }
    
    code += `\n    width: ${containerWidth}px;\n}`;
    
    codeOutput.textContent = code;
}

// Inicializa a aplicação
init();