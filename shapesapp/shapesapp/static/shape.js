const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");
const sizeValue = document.getElementById("sizeValue");

let selectedTool = "pen";
let selectedColor = "#3333cc";
let selectedSize = 5;

let drawing = false;
let startX = 0;
let startY = 0;

let shapes = [];
let history = [];

let preview = null;

// Select drawing tool
document.querySelectorAll(".tool").forEach(button => {
    button.addEventListener("click", function() {

        document.querySelectorAll(".tool").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");
        selectedTool = this.dataset.tool;
    });
});

// Change colour
colorPicker.addEventListener("input", function() {
    selectedColor = this.value;
});

// Change brush size
brushSize.addEventListener("input", function() {
    selectedSize = Number(this.value);
    sizeValue.textContent = selectedSize + " px";
});

// Get mouse position
function getPosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (event.clientX - rect.left) * canvas.width / rect.width,
        y: (event.clientY - rect.top) * canvas.height / rect.height
    };
}

// Draw a shape
function drawShape(shape) {

    ctx.beginPath();
    ctx.strokeStyle = shape.color;
    ctx.lineWidth = shape.size;
    ctx.lineCap = "round";

    if (shape.tool === "pen") {
        ctx.moveTo(shape.points[0].x, shape.points[0].y);

        shape.points.forEach(point => {
            ctx.lineTo(point.x, point.y);
        });

        ctx.stroke();
    }

    else if (shape.tool === "eraser") {
        ctx.strokeStyle = "white";
        ctx.lineWidth = shape.size;
        ctx.moveTo(shape.points[0].x, shape.points[0].y);

        shape.points.forEach(point => {
            ctx.lineTo(point.x, point.y);
        });

        ctx.stroke();
    }

    else if (shape.tool === "line") {
        ctx.moveTo(shape.x1, shape.y1);
        ctx.lineTo(shape.x2, shape.y2);
        ctx.stroke();
    }

    else if (shape.tool === "rectangle") {
        ctx.strokeRect(
            shape.x1,
            shape.y1,
            shape.x2 - shape.x1,
            shape.y2 - shape.y1
        );
    }

    else if (shape.tool === "circle") {
        let radius = Math.hypot(
            shape.x2 - shape.x1,
            shape.y2 - shape.y1
        );

        ctx.arc(shape.x1, shape.y1, radius, 0, Math.PI * 2);
        ctx.stroke();
    }
}

// Redraw canvas
function redraw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    shapes.forEach(shape => {
        drawShape(shape);
    });

    if (preview) {
        drawShape(preview);
    }
}

// Start drawing
canvas.addEventListener("pointerdown", function(event) {

    const pos = getPosition(event);

    drawing = true;
    startX = pos.x;
    startY = pos.y;

    history.push(JSON.stringify(shapes));

    if (selectedTool === "pen" || selectedTool === "eraser") {

        shapes.push({
            tool: selectedTool,
            color: selectedColor,
            size: selectedSize,
            points: [pos]
        });
    }

    canvas.setPointerCapture(event.pointerId);
});

// Continue drawing
canvas.addEventListener("pointermove", function(event) {

    if (!drawing) return;

    const pos = getPosition(event);

    if (selectedTool === "pen" || selectedTool === "eraser") {

        shapes[shapes.length - 1].points.push(pos);
        redraw();
    }

    else {
        preview = {
            tool: selectedTool,
            color: selectedColor,
            size: selectedSize,
            x1: startX,
            y1: startY,
            x2: pos.x,
            y2: pos.y
        };

        redraw();
    }
});

// Stop drawing
function stopDrawing(event) {

    if (!drawing) return;

    const pos = getPosition(event);

    if (selectedTool !== "pen" && selectedTool !== "eraser") {

        shapes.push({
            tool: selectedTool,
            color: selectedColor,
            size: selectedSize,
            x1: startX,
            y1: startY,
            x2: pos.x,
            y2: pos.y
        });
    }

    drawing = false;
    preview = null;
    redraw();
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

// Undo last drawing
document.getElementById("undoBtn").addEventListener("click", function() {

    if (history.length > 0) {
        shapes = JSON.parse(history.pop());
        preview = null;
        redraw();
    }
});

// Clear canvas
document.getElementById("clearBtn").addEventListener("click", function() {

    if (shapes.length > 0) {
        history.push(JSON.stringify(shapes));
        shapes = [];
        preview = null;
        redraw();
    }
});

// Download drawing
document.getElementById("downloadBtn").addEventListener("click", function() {

    const link = document.createElement("a");

    link.download = "my-drawing.png";
    link.href = canvas.toDataURL("image/png");

    link.click();
});