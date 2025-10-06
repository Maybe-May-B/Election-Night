import * as d from './draw.js'
import * as m from './math.js'

const init = () => {
    let canvas = new d.Canvas(new d.Point(500,500),{border: '1px solid black'});
    canvas.append();
    //canvas.rect(new d.Point(100),new d.Point(10,50),{fillStyle: 'red'}, true);
    //canvas.polygon(75,6,new d.Point(200),{strokeStyle: "green", lineWidth: 5},false);
    //points array for shape to test getClosedShapes
    let shapes = [];
    let properties = {
        strokeStyle: 'black',
        lineWidth: 2
    }
    shapes.push(canvas.rect(new d.Point(100,75),new d.Point(10),properties,false));
    shapes.push(canvas.rect(new d.Point(50),new d.Point(20),properties,false));
    shapes.push(canvas.rect(new d.Point(200,300),new d.Point(200),properties,false));
    
    console.log(shapes[0].intersecting(shapes[1],false));

    canvas.draw();
};

init();