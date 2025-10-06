//#region imports
import * as l from './lists.js'
import * as m from './math.js'
//#endregion



//#region methods

//#endregion



//#region classes

/**
 * A point in a 2D plane.
 */
export class Point{
    /**
     * Point Constructor
     * @param {Number} x The x-coordinate of the point.
     * @param {Number} y The y-coordinate of the point.
     */
    constructor(x=0,y=x){
        /**
         * The value along the x-axis.
         */
        this.x=x;
        /**
         * The value along the y-axis.
         */
        this.y=y;
    }

    /**
     * Creates a copy of the point that adds to its x and y values.
     * @param {Number} x The addition to the x value.
     * @param {Number} y The addition to the y value. By default, it's the same value as x.
     * @returns The new point with added values.
     */
    add = (x,y=x) => {
        //returns a new point
        return new Point(this.x + x, this.y + y);
    }
    /**
     * Creates a copy of the point that adds to its x value.
     * @param {Number} value The addition to the x value.
     * @returns The new point with the added value.
     */
    addX = value => {
        //returns a new point
        return new Point(this.x + value, this.y);
    }
    /**
     * Creates a copy of the point that adds to its y value.
     * @param {Number} value The addition to the y value.
     * @returns The new point with the added value.
     */
    addY = value => {
        //returns a new point
        return new Point(this.x,this.y + value);
    }
}
/**
 * A linear line between two points in a 2D plane
 */
export class Line {
    /**
     * Line Constructor
     * @param {Point} start The starting point of the line.
     * @param {Point} end The end point of the line.
     */
    constructor(start,end){
        /**
         * The starting point of the line. This point will always be the point provided, not the point closest to the origin (0,0).
         */
        this.start = start;
        /**
         * The end point of the line. This point will always be the point provided, not the point farthest from the origin (0,0).
         */
        this.end = end;
        /**
         * The midpoint of the line.
         */
        this.mid = new Point(end.x - (start.x/2), end.y - (start.y/2));
        /**
         * The smallest x and y values among the start and end points. The values don't have to come from the same point.
         */
        this.min = new Point(Math.min(start.x,end.x), Math.min(start.y,end.y));
        /**
         * The largest x and y values among the start and end points. The values don't have to come from the same point.
         */
        this.max = new Point(Math.max(start.x,end.x), Math.max(start.y,end.y));
        /**
         * The width and height of a right triangle, whose hypotenuse is the line.
         */
        this.dimensions = new Point(end.x-start.x, end.y-start.y);
        /**
         * The slope of the line. This is the quotient of the line's dimensions.
         */
        this.slope = this.dimensions.y/this.dimensions.x;
        /**
         * The y-value of the point at which the line does or would intersect with the y-axis. This is the difference of the starting point's y value, and the product of the slope and the starting point's x value.
         */
        this.intercept = start.y - (this.slope * start.x);
        /**
         * The angle created by the line and the x-axis, in degrees. This is the arctangent of the slope.
         */
        this.angle = Math.atan(this.slope);
        /**
         * The magnitude, or length, of the line. This is the square root of the sum of the line's dimensions squared.
         */
        this.magnitude = Math.sqrt(Math.pow(this.dimensions.x,2) + Math.pow(this.dimensions.y,2));
    }

    /**
     * Checks if a given point is on the line.
     * @param {Point} point The given point.
     * @returns a boolean, indicating whether the line returns the point's y value when given its x value, and if it's within the bounds of the line.
     */
    pointOnLine = point => {
        //checks if the point is between the line's x and y bounds
        //checks if its y-coordinate corresponds to the point's x-coordinate on the line.
        return m.inBetween(point.x,this.min.x,this.max.x) &&
            m.inBetween(point.y,this.min.y,this.max.y) &&
            this.findY(point.x) == point.y;
    }
    /**
     * Finds the y-value the line is or would have at a given x value.
     * @param {Number} x the given x-coordinate. This value doesn't have to be within the bounds of the line. Since the line is linear, a y value can still be found, as if the line extended to the given x value.
     * @returns A number, representing the found y-coordinate.
     */
    findY = x => {
        //returns the y value that corresponds to the given x value. This is found using y=mx+b, where m is the slope, and b is the y-intercept
        return (this.slope * x) + this.intercept;
    }
    /**
     * Finds the potential intersection point of this line and a given line, and checks if that point is within the bounds of this line.
     * @param {Line} b The given line.
     * @returns Either a point or boolean. If there is an intersection within the bounds of the this line, that point will be returned. If not, false will be returned.
     */
    findIntersect = b => {
        //the intersect of the two lines
        let intersect = new Point();
        //checks if the two lines are parallel, by checking if their slopes are equal
        if(this.slope != b.slope){
            /**
             * Finds the potential intersection point of a vertical line and a given line.
             * @param {Line} vertical The vertical line.
             * @param {Line} other The given line.
             * @returns Either a point or boolean. If there is an intersection within the bounds of the this line, that point will be returned. If not, false will be returned.
             */
            const verticalLineCondition = (vertical,other) => {
                //checks if the x-coordinate of the vertical line is within the horizontal range of the given line
                if(m.inBetween(vertical.start.x,other.start.x,other.end.x)){
                    //finds the given point's y-coordinate at the vertical line's x-coordinate
                    intersect.y = other.findY(vertical.start.x);
                    //checks if the y-coordinate of the intersect is within the vertical range of the given line
                    if(m.inBetween(intersect.y,vertical.start.y,vertical.end.y)){
                        //sets the intersect's x-coordinate to that of the vertical line
                        intersect.x = vertical.start.x;
                        return intersect;
                    }
                }
                return false;
            }
            //checks if this line is vertical
            if(this.slope == Infinity){
                //vertical lines have a unique method, as their slope is Infinity, meaning they have no y-intercept, and can't be added or subtracted from
                return verticalLineCondition(this,b);
            }
            //checks if the given line is vertical
            else if(b.slope == Infinity){
                return verticalLineCondition(b,this);
            }
            //for when neither line is vertical
            //checks if the two lines are within close proximity to each other, using AABB collision detection
            else if(AABB(this,b)){
                //finds the x-coordinate of the intersect
                //the x is found by dividing the difference between y-intercepts (b.b-a.b) and the reverse difference between slopes (a.m-b.m)
                //dividing by 0 is avoided by checking if the lines are parallel
                intersect.x = (b.intercept - this.intercept) / (this.slope - b.slope);
                //finds the y-coordinate of the intersect
                //findY from a and b will return the same value
                intersect.y = this.findY(intersect.x);
                //checks if the intersect is on b
                //if the intersect is on b, then it's on a as well
                if(this.pointOnLine(intersect)){
                    return intersect;
                }
            }
        }
        //returns false if one of the two checks fail
        return false;
    }
}
/**
 * An html tag that draws raster images, based on given shapes.
 */
export class Canvas {
    /**
     * A solo object to be drawn on the canvas.
     */
    Shape = class Shape {
        /**
         * Shape Constructor
         * @param {CanvasRenderingContext2D} ctx A context for the canvas's 2D methods.
         * @param {Array<Point>} points Each point that comrpises the shape. A line is drawn from each point to the following point.
         * @param {Object} properties The drawing properties of the shape. Each property has to have the same name as the property name used by the 2D Canvas API. The default is an empty object.
         * @param {Boolean} closed A flag indicating whether the shape should be closed. If true, a line is drawn from the last point to the first point. The default value is true.
         * @param {Boolean} fill A flag indicating whether the shape should be closed. If true, every closed space in the shape will be filled by the color specified by the fillStyle property. The default value is false.
         */
        constructor(ctx,points,properties={},closed=true,fill=false){
            /**
             * A context for the canvas's 2D methods.
             */
            this.ctx = ctx;
            /**
             * The drawing properties of the shape, to be assigned to the canvas context when the shape is drawn.
             */
            this.properties = properties;
            
            /**
             * The points, or vertices, of the shape.
             */
            this.points = points;
            /**
             * The lines, or edges of the shape.
             */
            this.lines = [];
            //goes through each point, except the last point
            for(let i=0; i<points.length-1;i++){
                //pushes a line between the current point and the next point
                this.lines.push(new Line(points[i],points[i+1]));
            }
            //checks if the shape is closed
            if(closed){
                //pushes a line between the last point and the first point
                this.lines.push(new Line(points[points.length-1],points[0]));
            }
            /**
             * The maximum x and y values of the points.
             */
            this.max = new Point(Math.max(...l.getPropertyArray(this.points,'x')), Math.max(...l.getPropertyArray(this.points,'y')));
            /**
             * The minimum x and y values of the points.
             */
            this.min = new Point(Math.min(...l.getPropertyArray(this.points,'x')), Math.min(...l.getPropertyArray(this.points,'y')));
            /**
             * The centroid of the shape. Its coordinates are the average of the x and y values of the shape's points.
             */
            this.center = new Point(m.sumArray(l.getPropertyArray(this.points,'x')),m.sumArray(l.getPropertyArray(this.points,'y')));

            /**
             * The flag indicating whether the shape's points will create a closed shape.
             */
            this.closed = closed;
            /**
             * The flag indicating whether the shape's closed spaces will be filled.
             */
            this.fill = fill;
        }

        /**
         * Splits the shape into each closed shape its lines make, then creates a group. 
         * @returns an array of shapes, with each shape representing a closed area created by the shape.
         */
        getClosedShapes = () => {
            //every closed shape created by the shape's lines
            let shapes = [];
            //every collection of points that make up a closed shape
            let shapePoints = [];
            //the points that make up the shape, including the intersection points
            let points = [];
            //adds each point via a for loop, so points is only a shallow copy of this.points
            for(let i=0; i<this.points.length; i++){
                points.push(this.points[i]);
            }
            //each intersection point, along with the lines that create intersection point
            //the intersection between the first and last line is included as a starting point for creating the new shapes
            let intersects = [this.points[0]];
            //goes through each line of the shape
            for(let i=0; i<this.lines.length-1;i++){
                //goes through each line after the current line, avoiding pairs that have already been checked, and checks of the same line
                for(let j=i+1; j<this.lines.length; j++){
                    //the current intersection point being checked for
                    let current = this.lines[i].findIntersect(this.lines[j]);
                    //checks if there is an intersection point with the two lines currently being checked
                    if(current){
                        intersects.push(current);
                        //adds the intersect point to the indices after the starting points of the intersecting lines
                        //findIndex is used because everytime a intersect point is added, the index of the pre-existing points change
                        points.splice(points.findIndex((point) => {return point == this.points[i];}) + 1,0,current);
                        points.splice(points.findIndex((point) => {return point == this.points[j];}) + 1,0,current);
                    }
                }
            }
            //goes through each intersection point
            for(let i=0; i<intersects.length; i++){
                //pushes a new array with the current intersect as the starting point
                shapePoints.push([intersects[i]]);
                //goes through each point, starting at the index of the first instance of the current intersection point
                for(let j=points.findIndex((point)=>{return point == intersects[i]})+1; j<points.length; j++){
                    //checks if the current point is one of the intersects
                    if(intersects.includes(points[j])){
                        //checks if the current point is the current intersect
                        if(points[j] == intersects[i]){
                            //stops the for loop
                            j=points.length;
                        }
                        //if the current point is any other intersect
                        else{
                            //pushes the current index to the last instance of the intersection point the current point is equal to
                            j=points.findLastIndex((point)=>{return point == points[j]});
                            //pushes that interesection point
                            shapePoints[i].push(points[j]);
                        }
                    }
                    else{
                        //pushes the current point
                        shapePoints[i].push(points[j]);
                    }
                }
                //converts the array of points to a shape
                shapes.push(new Shape(this.ctx,shapePoints[i],this.properties,this.closed,this.fill));
            }
            return shapes;
        }
        /**
         * Checks if this shape, 'a,' is intersecting with a given shape, 'b.'
         * @param {Shape} b The given shape.
         * @param {Boolean} returnArray A flag indicating the type of variable being returned. If true, an array will be returned, indicating the points of 'b' that are intersecting with 'a.' If false, a bool will be returned, indicating if at least one point of 'b' is intersecting with 'a.' The default value is false.
         * @returns A bool or array, depending on whether returnArray is set to true.
         */
        intersecting = (b,returnArray=false) => {
            //a count of every point of b that's inside this shape
            let pointsInside = [];
            //goes through each of this b's points
            for(let i=0; i<b.points.length; i++){
                //a straight line from the current point to a point guaranteed to be outside of the shape
                let ray = new Line(b.points[i],new Point(this.max.x + 1,b.points[i].y));
                //a count of intersects between the ray and the shape
                let intersects = 0;
                //goes through each of this shape's lines
                for(let j=0; j<this.lines.length; j++){
                    //checks if the y-coordinate of the ray is between the current line's start and end y-values
                    if(m.inBetween(ray.start.y,this.lines[j].start.y,this.lines[j].end.y)){
                        //finds the potential current intersect
                        let current = ray.findIntersect(this.lines[j]);
                        //checks if an intersect exists
                        if(current){
                            //adds 1 to the intersects count
                            intersects++;
                        }
                    }
                }
                //checks if the number of intersects is odd, aspoints inside the shape will have an odd number of intersects
                if(m.isOdd(intersects)){
                    //checks if the return type is an array
                    if(returnArray){
                        //adds the current point to the array
                        pointsInside.push(b.points[i]);
                    }
                    //if an array isn't being returned, only a partial check is needed
                    else{
                        //as long as at least one point is inside the shape, the two shapes are intersecting
                        return true;
                    }
                }
            }
            //checks if at least one point is inside the shape
            //this if block will only be reached under two conditions: 'b' is not intersecting with this shape, or returnArray is true
            if(pointsInside.length > 0){
                return pointsInside;
            }
            else{
                return false;
            }
        }
        //#region logic methods
        /**
         * Checks where this shape, 'a,' and a given shape, 'b' intersect, and generates a shape of the area where 'a' is NOT intersecting with 'b'.
         * @param {Shape} b The given shape. The new shape won't include any of this shape's area.
         * @returns An array of points, representing the area that's occupied by 'a,' but NOT 'b.'
         */
        NOT = b => {
            let intersection = this.intersecting(b,true);
            if(intersection){
                //
            }
            //if 'a' and 'b' aren't intersecting, then the points of 'a' are returned
            else{
                return this.points;
            }
        }
        /**
         * Checks where this shape, 'a,' and a given shape, 'b,' intersect, then generates a shape of their combined area.
         * @param {Shape} b The given shape. The new shape will include all of this shape's area.
         * @returns A shape, representing the area that's occupied by either 'a' OR 'b.'
         */
        OR = b => {
            //
        }
        /**
         * Checks where this shape, 'a,' and a given shape, 'b,' intersect, then generates a shape of the area where they intersect.
         * @param {Shape} b The given shape. The new shape will include the area of the shape that intersects with 'a.'
         * @returns A shape, representing the area occpied by both 'a' AND 'b.'
         */
        AND = b => {
            //
        }
        /**
         * Checks where this shape, 'a,' and a given shape, 'b,' intersect, then generates a shape of the combined area where they don't intersect.
         * @param {Shape} b The given shape. The new shape will include the area of the shape that's not intersecting with 'a.'
         * @returns An array of shapes, representing the area that's occupied by 'a' or 'b,' but not both. 
         */
        XOR = b => {
            //
        }
        //#endregion

        //#region translation methods
        /**
         * Move the shape by a given translation.
         * @param {Point} translations The x and y values that each of the shape's points is altered by.
         */
        translate = translations => {
            //moves the shape the given amount of units
            this.ctx.translate(translations.x,translations.y);
        }

        /**
         * Rotate the shape by a given angle, around a given point.
         * @param {Number} angle The angle the shape is rotated by, in degrees.
         * @param {Point} center The center of rotation, or point the shape rotates around. By default, this parameter is the shape's center.
         */
        rotate = (angle,center=this.center) => {
            //moves the shape to the center of rotation
            this.ctx.translate(center.x,center.y);
            //rotates the shape
            this.ctx.rotate(angle * Math.PI / 180);
            //undoes the translation
            this.ctx.translate(-center.x,-center.y);
        }

        /**
         * Scale the shape by given x and y values, around a given point.
         * @param {Point} scaling The x and y scaling factors. The x and y values of each point are multiplied by the x and y scaling factors, respectively.
         * @param {Point} center The center of scaling, or point the shape scales around. By default, this parameter is the shape's center.
         */
        scale = (scaling,center=this.center) => {
            //moves the shape to the center of scaling
            this.ctx.translate(center.x,center.y);
            //scales the shape
            this.ctx.scale(scaling.x,scaling.y);
            //undoes the translation
            this.ctx.translate(-center.x,-center.y);
        }
        //#endregion

        /**
         * Draw the shape to the canvas. A line is drawn between each point, then the shape is stylized based on the given properties.
         */
        draw = () => {
            //assigns the shape's properties to the context's properties
            for (const property in this.properties) {
                this.ctx[property] = this.properties[property];
            }

            //begins the path to be drawn from point to point
            this.ctx.beginPath();

            //moves the context to the first point, making it the start of the path
            this.ctx.moveTo(this.points[0].x,this.points[0].y);
            //goes through each point in the points array. i is equal to i in order to exclude the first point
            for(let i=1; i<this.points.length; i++){
                //draws a line to the next point
                this.ctx.lineTo(this.points[i].x,this.points[i].y);
            }
            //checks if the closed flag is true
            if(this.closed){
                //draws a line between the last and first point
                this.ctx.lineTo(this.points[0].x,this.points[0].y);
            }
            //draws the lines connecting each point. The style of the line is based on the shape's properties
            /* the stroke styling is affected by the following properties:
                - lineWidth => the width of each line, in canvas units. The default value is 1
                - lineCap => the pattern each line's start and end is given. The default value is "butt."
                This property can be one of three string values:
                    - butt => the line's ends are flat.
                    - round => the line's ends are round. The rounded ends extend beyond the line's points
                    - square => the line's ends are flat. The flattened ends extend beyond the line's points
                - lineJoin => the pattern drawn where two lines meet. The default value is "miter."
                This property can be one of three string values:
                    - round => a rounded arc is drawn, connecting the exposed line ends
                    - bevel => a triangle is drawn, connecting the exposed line ends, and giving the lines a flat edge
                    - miter => a miter is drawn, which extends the exposed line ends in their respective directions, until they touch. 
                    This gives the line a sharp edge. This miter can be affected by miterLimit
                - miterLimit => the maximum length a line can be extended past its end points, in order to join it with another line.
                If a miter were go beyond the miter limit, the meeting point of the two lines is beveled. The default value is 10
                - lineDashOffset => the number of units a dashed line is drawn rightward of its starting point. The default value is 0
                - strokeStyle => the color of each line. This can be a color's name, hexadecimal, rgb, hsl, hwb, lab, lch, or light-dark value.
                The default value is "black"
            */
            this.ctx.stroke();

            //checks if the fill flag is set to true
            if(this.fill){
                //fills every closed space in the shape. The color used is determined by fillStyle
                //fillStyle, like strokeStyle can be a color's name, hexadecimal, rgb, hsl, hwb, lab, lch, or light-dark value.
                //the default value of fillStyle is "black"
                this.ctx.fill();
            }

            //closes the path of the shape
            this.ctx.closePath();
            //reset every translation, rotation, and scaling applied to the shape
            this.ctx.resetTransform();
        }
    }

    /**
     * A bundle of shapes to be drawn on the canvas, with the same transformations applied to each shape
     */
    Group = class Group {
        /**
         * Group Constructor
         * @param {Array<Shape>} shapes Every shape in the group.
         * @param {Number} main The index of the main shape in the group. This shape's center will be assigned the group, which will be the default point for rotation and scaling. The default value is 0.
         */
        constructor(shapes,main=0){
            /**
             * an array of every shape in the group.
             */
            this.shapes = shapes;
            /**
             * an array of every point in the group. This combines the points of the group's shapes.
             */
            this.points = [];
            //goes through each shape
            for(let i=0; i<this.shapes.length; i++){
                //adds the points of the current shape
                this.points.push(...this.shapes[i].points);
            }
            /**
             * the center of the group.
             */
            this.center = shapes[main].center;
        }

        /**
         * Adds a shape to the group.
         * @param {Shape} shape The shape to be added.
         */
        add = shape => {
            //adds the current shape
            this.shapes.push(shape);
            //adds the points of the new shape to the points array
            this.points.push(...shape.points);
        }
        /**
         * Moves a shape from an array to the group.
         * @param {Array<Shape>} array The array with the desired shape.
         * @param {Number} index The index of the shape to be added from the array.
         */
        import = (array,index) => {
            //pushes the desired shape to the group
            this.shape.push(array[index]);
            //adds the points of the desired shape
            this.points.push(...array[index].points);
            //removes the shape from the array
            array.splice(index,1);
        }
        /**
         * Move each shape by a given translation.
         * @param {Point} translations The x and y values that each shape points is altered by.
         */
        translate = translations => {
            //goes through each shape
            for(let i=0; i<this.shapes.length; i++){
                //translates the current shape, using their translate function. This allows groups in the group to also be drawn
                this.shapes[i].translate(translations);
            }
        }

        /**
         * Rotate each shape by a given angle, around a given point.
         * @param {Number} angle The angle each shape is rotated by, in degrees.
         * @param {Point} center The center of rotation, or point the shapes rotate around. By default, this parameter is the main shape's center.
         */
        rotate = (angle,center=this.center) => {
            //goes through each shape
            for(let i=0; i<this.shapes.length; i++){
                //rotates the current shape
                this.shapes[i].rotate(angle,center);
            }
        }

        /**
         * Scale each shape by given x and y values, around a given point.
         * @param {Point} scaling The x and y scaling factors. The x and y values of each point are multiplied by the x and y scaling factors, respectively.
         * @param {Point} center The center of scaling, or point the shapes scale around. By default, this parameter is the main shape's center.
         */
        scale = (scaling,center=this.center) => {
            //goes through each shape
            for(let i=0; i<this.shapes.length; i++){
                //scales the current shape
                this.shapes[i].scale(scaling,center);
            }
        }

        /**
         * Draw each shape of the group to the canvas. A line is drawn between each point of an shape, then that shape is stylized based on the given properties.
         */
        draw = () => {
            //goes through each shape
            for(let i=0; i<this.shapes.length; i++){
                //draws the current shape
                this.shapes[i].draw();
            }
        }
    }

    /**
     * Canvas Constructor
     * @param {Point} dimensions The length and width of the canvas.
     * @param {Object} properties the visual properties of the canvas, such as the background color and border styling. Each property is added to canvas tag's style attribute. The properties name must correspond to the CSS style names.
     */
    constructor(dimensions,properties={}){
        /**
         * The canvas tag to be printed in the html file.
         */
        this.canvas = document.createElement("canvas");
        /**
         * The width of the canvas.
         */
        this.canvas.width = dimensions.x;
        /**
         * The height of the canvas.
         */
        this.canvas.height = dimensions.y;
        /**
         * The canvas context, which supplies the methods used the draw and transform the canvas's shapes.
         */
        this.ctx = this.canvas.getContext("2d");
        /**
         * The properties of the canvas. These properties won't be given to the shapes drawn onto the canvas, only the canvas itself.
         */
        this.properties = properties;
        // initializes the canvas style attribute
        this.canvas.style = ``;
        //goes through each property in properties
        for (const property in properties) {
            //adds the current property to the style attribute
            this.canvas.style[property] = properties[property];
        }
        /**
         * Every shape and group of shapes to be drawn by the canvas.
         */
        this.shapes = [];
    }

    /**
     * Appends the canvas to an element in an html file
     * @param {Element} location the html element the canvas will be appended to
    */
    append = (location=document.querySelector('body')) => {
        location.append(this.canvas);
    }

    /**
     * Creates a rectangle of given dimensions, then adds it to the canvas at a given position.
     * @param {Point} dimensions The width and height of the rectangle.
     * @param {Point} position The top-left corner of the rectangle.
     * @param {Object} properties The drawing properties of the rectangle. The default value is an empty object.
     * @param {Boolean} fill A flag indicating whether the rectangle will be filled. The default value is false.
     * @returns The rectangle added to the canvas. 
     */
    rect = (dimensions,position,properties={},fill=false) => {
        //the new rectangle, who will be closed no matter the parameters
        let shape = new this.Shape(this.ctx,
            [position,position.addX(dimensions.x),position.add(dimensions.x,dimensions.y),position.addY(dimensions.y)],
            properties,
            true,
            fill);
        //pushes the new rectangle to the canvas
        this.shapes.push(shape);
        
        //returns the rectangle
        return shape;
    }
    /**
     * Creates a polygon with equal length sides, then adds it to the canvas.
     * @param {Number} radius The distance detween each point and the center of the polygon.
     * @param {Number} sides The number of sides the polygon has.
     * @param {Point} center The center of the polygon.
     * @param {Object} properties The drawing properties of the polygon. The default value is an empty object.
     * @param {Boolean} fill A flag indicating whether the polygon will be filled. The default value is false.
     * @returns The polygon added to the canvas.
     */
    polygon = (radius,sides,center,properties={},fill=false) => {
        //array for points
        let points = [];
        //the angle change between each point
        let theta = (2.0 * Math.PI)/sides;
        //creates each point of the polygon
        for(let i=0; i<sides; i++){
            //creates a point, whose displacement from the center is the product of the radius and either the cos or sin of the angle 
            points.push(new Point(center.x + (radius * Math.cos(theta*i)), center.y + (radius * Math.sin(theta*i))));
        }
        //the new polygon, who will be closed no matter the parameters
        let shape = new this.Shape(this.ctx,points,properties,true,fill);
        //pushes the new polygon to the canvas
        this.shapes.push(shape);
        
        //returns the shape
        return shape;
    }

    /**
     * Adds a shape to the canvas.
     * @param {Array<Point>} points The points of the new shape.
     * @param {Object} properties The properties of the new shape.
     * @param {Boolean} closed A flag indicating whether the new shape will be closed. The default value is true.
     * @param {Boolean} fill A flag indicating whether the new shape will be filled. The default value is false.
     */
    add = (points,properties,closed=true,fill=false) => {
        //pushes the new shape
        this.shapes.push(new this.Shape(this.ctx,points,properties,closed,fill));
    }
    /**
     * Removes a shape from the canvas.
     * @param {Number} index The index of the shape to be removed. The default value is 0, which corresponds to the first shape in the shapes array.
     */
    remove = (index=0) => {
        //removes the shape from shapes array
        this.shapes.splice(index,1);
    }
    /**
     * Creates a group of shapes already assigned to the canvas.
     * @param {Array<Number>} indices The indices of each shape in the shapes array to be assigned to the group.
     * @param {Number} main The index of the main shape. The group's center will be that of the main shape.
     */
    createGroup = (indices,main) => {
        let group = [];
        //goes through each index
        for(let i=0; i<indices.length; i++){
            //pushes the shape of the current index
            group.push(this.shapes[indices[i]]);
        }
        this.shapes.push(new this.Group(group,main));
    }
    /**
     * Draws each shape to canvas.
     */
    draw = () => {
        //clears canvas before drawing
        this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height);
        //goes through each shape or group
        for(let i=0; i<this.shapes.length; i++){
            //uses each shape and group's draw method
            this.shapes[i].draw();
        }
    }
};
//#endregion



//#region objects

//#endregion