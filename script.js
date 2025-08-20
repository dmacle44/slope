const canvas = document.getElementById('graph');
const ctx = canvas.getContext('2d');
const slopeInput = document.getElementById('slope');
const interceptInput = document.getElementById('intercept');
const slopeDisplay = document.getElementById('slope-display');
const interceptDisplay = document.getElementById('intercept-display');
const plotBtn = document.getElementById('plot-btn');

canvas.width = 600;
canvas.height = 600;

const padding = 40;
const graphWidth = canvas.width - 2 * padding;
const graphHeight = canvas.height - 2 * padding;
const centerX = canvas.width / 2;
const centerY = canvas.height / 2;

const scale = 20;
const minX = -15;
const maxX = 15;
const minY = -15;
const maxY = 15;

function drawGrid() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    
    for (let i = minX; i <= maxX; i++) {
        const x = centerX + i * scale;
        ctx.beginPath();
        ctx.moveTo(x, padding);
        ctx.lineTo(x, canvas.height - padding);
        ctx.stroke();
    }
    
    for (let i = minY; i <= maxY; i++) {
        const y = centerY - i * scale;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - padding, y);
        ctx.stroke();
    }
    
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    
    ctx.beginPath();
    ctx.moveTo(centerX, padding);
    ctx.lineTo(centerX, canvas.height - padding);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(padding, centerY);
    ctx.lineTo(canvas.width - padding, centerY);
    ctx.stroke();
    
    ctx.fillStyle = '#333';
    ctx.font = '12px Arial';
    
    ctx.fillText('0', centerX + 5, centerY - 5);
    
    for (let i = minX; i <= maxX; i += 5) {
        if (i !== 0) {
            const x = centerX + i * scale;
            ctx.fillText(i.toString(), x - 5, centerY + 20);
        }
    }
    
    for (let i = minY; i <= maxY; i += 5) {
        if (i !== 0) {
            const y = centerY - i * scale;
            ctx.fillText(i.toString(), centerX - 25, y + 5);
        }
    }
    
    ctx.fillStyle = '#333';
    ctx.font = 'bold 14px Arial';
    ctx.fillText('x', canvas.width - padding - 10, centerY - 10);
    ctx.fillText('y', centerX + 10, padding - 5);
    
    ctx.beginPath();
    ctx.moveTo(canvas.width - padding, centerY);
    ctx.lineTo(canvas.width - padding - 10, centerY - 5);
    ctx.lineTo(canvas.width - padding - 10, centerY + 5);
    ctx.closePath();
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(centerX, padding);
    ctx.lineTo(centerX - 5, padding + 10);
    ctx.lineTo(centerX + 5, padding + 10);
    ctx.closePath();
    ctx.fill();
}

function plotLine(slope, intercept) {
    drawGrid();
    
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    const startX = minX;
    const endX = maxX;
    const startY = slope * startX + intercept;
    const endY = slope * endX + intercept;
    
    const pixelStartX = centerX + startX * scale;
    const pixelStartY = centerY - startY * scale;
    const pixelEndX = centerX + endX * scale;
    const pixelEndY = centerY - endY * scale;
    
    ctx.moveTo(pixelStartX, pixelStartY);
    ctx.lineTo(pixelEndX, pixelEndY);
    ctx.stroke();
    
    if (Math.abs(intercept) <= maxY) {
        ctx.fillStyle = '#764ba2';
        ctx.beginPath();
        ctx.arc(centerX, centerY - intercept * scale, 6, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.fillStyle = '#764ba2';
        ctx.font = 'bold 12px Arial';
        ctx.fillText(`(0, ${intercept})`, centerX + 10, centerY - intercept * scale - 10);
    }
    
    if (intercept !== 0 && Math.abs(-intercept/slope) <= maxX) {
        const xIntercept = -intercept / slope;
        ctx.fillStyle = '#764ba2';
        ctx.beginPath();
        ctx.arc(centerX + xIntercept * scale, centerY, 6, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.fillText(`(${xIntercept.toFixed(1)}, 0)`, centerX + xIntercept * scale + 10, centerY + 20);
    }
}

function updateEquation() {
    const slope = parseFloat(slopeInput.value) || 0;
    const intercept = parseFloat(interceptInput.value) || 0;
    
    slopeDisplay.textContent = slope;
    
    if (intercept >= 0) {
        interceptDisplay.textContent = intercept;
    } else {
        interceptDisplay.textContent = `(${intercept})`;
    }
}

function handlePlot() {
    const slope = parseFloat(slopeInput.value) || 0;
    const intercept = parseFloat(interceptInput.value) || 0;
    
    updateEquation();
    plotLine(slope, intercept);
}

slopeInput.addEventListener('input', updateEquation);
interceptInput.addEventListener('input', updateEquation);
plotBtn.addEventListener('click', handlePlot);

slopeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePlot();
});

interceptInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePlot();
});

drawGrid();
plotLine(1, 0);