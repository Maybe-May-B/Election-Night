//#region imports
import * as d from './draw.js'
//#endregion


//#region methods

/**
 * Checks if a given value is odd.
 * @param {Number} value The given value. It must be an integer. Otherwhise, the method will always return false.
 * @returns A bool, representing whether the given value is even or odd.
 */
export const isOdd = value => {
    //checks if the value has a remainder of 1 when divided by 2. Every even value and zero won't have a remainder
    return value % 2 == 1;
}
/**
 * Checks if a given value is between two other values.
 * @param {Number} value The number being checked.
 * @param {Number} min The smaller number the value is being checked against.
 * @param {Number} max The larger number the value is being checked against.
 * @param {Number} padding Padding for min and max, in order to shrink the range the value can be in. This number is added to the min, and subtracted from the max. The default value is 0.
 * @returns A boolean, representing whether the given value is between the min and max values.
 */
export const inBetween = (value, min, max, padding=0) => {
    //checks if the value is greater than or equal to the min value plus padding, and less than or equal to the max value minus padding
    return value >= min + padding && value <= max - padding;
}
/**
 * Calculates the sum of every value in an array.
 * @param {Array} array - A number array, storing the elements that will be summed.
 * @returns A positive integer, representing the sum of the array's values.
 */
export const sumArray = array => {
    //initializes the sum value
    let sum = 0;
    //runs through each number in the array, and adds it to the sum
    array.forEach(number => {
        sum += number;
    });
    //returns the sum
    return sum;
};
/**
 * Checks if two axis-aligned bounding boxes are overlapping with each other. An axis-aligned bounding box is a rectangle or square made of only vertical and horizontal lines. If any of the lines are diagonal, then the box isn't axis-aligned.
 * @param {*} a The first box. Only min and max x and y values of this object are used, meaning that that 'a' doesn't have to be a canvas rectangle. A line representing the diagonal of the box can also be used.
 * @param {*} b The second box. Like with 'a,' this box can be any object with minimum and maximum point values.
 * @returns A boolean, representing whether the two boxes are colliding.
 */
export const AABB = (a,b) => {
    //checks if a and b pass the four tests for AABB collision detection
    return (a.min.x < b.max.x && 
        a.max.x > b.min.x && 
        a.min.y < b.max.y && 
        a.max.y > b.min.y);
};
//#endregion

//#region classes
/**
 * A circular graph of arc segments. Each arc represents an element, with its size corresponding to the percentage its value takes up of a total.
 */
export class PieChart {
    /**
     * An arc segment of the pie chart. This segment is made of three vertices, with two being on the perimeter of the chart, and one being at the exact center of the chart.
     */
    Segment = class Segment{
        /**
         * Updates the percentage, angle, arc length, and area of the segment.
         * @param {Number} total The current total of the pie chart.
         */
        update = (total) => {
            /**
             * The percentage of the segment's value that makes up the pie chart's total.
             */
            this.percentage = this.value/total;
            /**
             * The angle created by the segment.
             */
            this.angle = this.percentage * 360;
            /**
             * The length of the curved side of the segment. This number is updated everytime the total of the pie chart changes.
             */
            this.length = 2 * Math.PI * this.radius * this.percentage;
            /**
             * The area of the segment. This number is updated everytime the total of the pie chart changes.
             */
            this.area = Math.PI * Math.pow(this.radius,2) * this.percentage;
        }
        /**
         * Segment constructor
         * @param {String} name The name of the segment.
         * @param {Number} value The numerical value of the segment.
         * @param {Number} total The sum of the every segment value in the pie chart.
         * @param {Number} radius The radius of the pie chart.
         */
        constructor(name,value,total,radius){
            /**
             * The name of the segment.
             */
            this.name = name;
            /**
             * The value of the segment.
             */
            this.value = value;
            /**
             * The current radius of the pie chart. This is also the length of the two straight segments that make up the segment.
             */
            this.radius = radius;
            //initializes the percentage, angle, length, and area
            this.update(total);
        }
    }

    /**
     * Pie Chart constructor
     * @param {Array<Object>} segments The name and value of each segment of the pie chart. Each element is an object with string value titled 'name,' and a number value titled 'value.'
     * @param {Number} radius The radius of the pie chart.
     */
    constructor(segments,radius){
        /**
         * The segments that make up the pie chart. This is not the same as the segments parameter, as the elements of this array will follow the structure of the Segment class.
         */
        this.segments = [];
        /**
         * The radius of the pie chart.
         */
        this.radius = radius;
        /**
         * The sum of every segment's value.
         */
        this.total = 0;
        //goes through each segment
        for(let i=0; i<segments.length; i++){
            //adds the current segment's value to the total.
            this.total += segments[i].value;
        }
        //goes through each segment again, but with the total calculated
        for(let i=0; i<segments.length; i++){
            //initializes the current segment
            this.segments.push(new this.Segment(segments[i].name,segments[i].value,this.total,this.radius));
        }
    }

    /**
     * Updates the percentage, angle, arc length, and area of each segment.
     */
    update = () => {
        //goes through each segment
        for(let i=0; i<this.segments.length; i++){
            //updates the current segment's values with the given total
            this.segments[i].update(this.total);
        }
    }
    /**
     * Adds a new segment to the pie chart.
     * @param {String} name The name of the new segment.
     * @param {Number} value The value of the new segment.
     */
    add = (name,value) => {
        //adds the new segment's value to the total
        this.total += value;
        //updates all the segments, except for the new one
        this.update();
        //adds the new segment
        this.segments.push(new this.Segment(name,value,this.total,this.radius));
    }
    /**
     * Removes a segment from the pie chart.
     * @param {Number} index The index of the segment to be removed.
     */
    remove = index => {
        //removes the value of the segment at the given index
        this.total -= this.segments[index].value;
        //removes the segment
        this.segments.splice(index,1);
        //updates the remaining segments
        this.update();
    }
    /**
     * Adds to the value of a segment.
     * @param {Number} index The index of the segment to be added to.
     * @param {Number} value The value of the addition to the segment's value.
     */
    addToSegment = (index,value) => {
        //adds the value to the given segment
        this.segments[index] += value;
        //updates the total
        this.total += value;
        //updates the segments
        this.update();
    }
}
//#endregion