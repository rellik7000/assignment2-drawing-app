const canvas = document.getElementById('drawing-board'); //First save reference for the toolbar and canvas element
const toolbar = document.getElementById('toolbar');
const ctx = canvas.getContext('2d'); //get the drawing content of the canvas and provide 2d as a parameter bc we want to draw in 2d

//get the horizontal and vertical offsets of the canvas, which tells the distance the canvas has from the viewport
const canvasOffsetX = canvas.offsetLeft;//offset will be 70px as the toolbar has 70px of width
const canvasOffsetY = canvas.offsetTop;//top offset will be 0 as we dont have anything above the canvas

//specify the exact width and height of our canvas
//to make the canvas take the full remaiing space we have to get teh windwo's inner width and height. Subtract the matching of sets 
canvas.width = window.innerWidth - canvasOffsetX;
canvas.height = window.innerHeight - canvasOffsetY;

//create some global variables
let isPainting = false; //this defines whether we are currenlty drawing or not. Will initiasize this as false
//to hold the widht ofhte line we will store in this linewidth variable 
let lineWidth = 5;//user will be able to change the value of this variable 
let startX;//hold x and y coordinates where we started the drawing from. The declaration variable is let because the value will change over time. 
let startY;

//click event listener for the toolbar and when the clear button is clciked so the target id is clear
toolbar.addEventListener('click', e =>{
    if(e.target.id === 'clear'){
        ctx.clearRect(0, 0, canvas.width, canvas.height); //call clear react method of the canvas context this will set every pixel to white in the provided area and want to clear the whole canvas, so we have to provide canvas wdith and height 
    }
});

//handle input changes inside the toolbox.
toolbar.addEventListener('change', e =>{ //add change event listener to the toolbox
//if event targets id is stroke. stroke color was changed, set the context stroke style to the next value
    if(e.target.id === 'stroke'){
        ctx.strokeStyle = e.target.value;
    }

    if(e.target.id === 'lineWidth'){ //if the line width was chnaged then we will modify the value of the global line width variable
        lineWidth = e.target.value;
    }
});

//throw function
const draw = (e) => {
    if(!isPainting){// if the is painting variuable false then we weill simple return because we do not want to draw otherwiuse 
        return;
    }

    ctx.lineWidth = lineWidth; //otherwise we set the line width of the context with our global varibale lined wodth 
    ctx.lineCap = 'round'; //round because we want to have a pen like effect 

    ctx.lineTo(e.clientX - canvasOffsetX, e.clientY);//use line to method and provide x and y coordinates. this will create a new path and start drawing the line. MOST importnat thing here is subtracting the offset x from client x. 
    ctx.stroke();//call stroke method of the context to colorize our line. we call it here to see the progression when we draw 
}

//drawing mechanism
canvas.addEventListener('mousedown', (e) =>{ //when the user clicks down the button - add mouse down event listener 
    isPainting = true; //set to true because we started painting 
    startX = e.clientX; //save x anbd y coordinates where we started to drawing from 
    startY = e.clientY; //can client x nd client y value from the event becauyse they gold the x and y coordinates of the nouse when the event is triggered 
});

canvas.addEventListener('mouseup', e => { //add event listener to the mouse up event - occurs when finsh dfrawing 
    isPainting = false; //the event handler will be set to false bec we are not drawing anymore. 
    ctx.stroke();//call the stroke method of the context to color our line
    ctx.beginPath(); //call the beginPath method - just finshed drawing. This is neede bec it closes the path that drew. when we want to draw a new line, it will not contine the previous one. 
});

canvas.addEventListener('mousemove', draw);