let canvas = document.getElementById("canvas");
let context = canvas.getContext("2d");

canvas.width = window.innerWidth - 30;
canvas.height = window.innerHeight - 10;

canvas.style.border = '5px solid red';

let canvas_width = canvas.width;
let canvas_height = canvas.height;

let shapes = [];
shapes.push( { x: 0, y: 0, width: 200, height: 200, color: 'maroon'} );
shapes.push( { x: 220, y: 0, width: 100, height: 100, color: 'darkred'} );

let draw_shapes = function() {
    context.clearRect(0, 0, canvas_width, canvas_height);
    for (let shape of shapes) {
        context.fillStyle = shape.color;
        context.fillRect(shape.x, shape.y, shape.width, shape.height);
    }
}