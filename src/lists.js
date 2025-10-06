


//#region methods
/**
 * Test
 * @param {Array<Object>} array a
 * @param {String} property b
 * @returns 
 */
export const getPropertyArray = (array,property) => {
    let propertyArray = [];
    for(let i=0; i<array.length; i++){
        if(array[i][property]){
            propertyArray.push(array[i][property]);
        }
    }

    return propertyArray;
};
//#endregion