"use strict";


/*
    we get CSS properties with:

    element.style.property

    But, if we i do:
    console.log(elemnt.style.anyProperty);

    if will give "undefined" becuase we can only
    get styles through this when we've set that
    style through this method.

    if we want to get any css property of the element,
    we have to use:

    const elemntAllProperties = getComputedStyle(element);
    
*/

/*
    we can also set properties like:

    element.style.setProperty(property, value);

    especially, when we have to set custom-properties (variables),
    we can only do this with this method.

*/

/*
    when we have to get the attribute of any HTML Element,
    we can get this by 
    
        element.attribute.

    but this is only valid for the standard attributes,
    e.g. "type" for "input", "href" for "a (link)",
         "src" for "img".

    to get our own set attributes, we can use:

    element.getAttribute() method as DOM doesn't recognize
    our own set attributes:

    e.g. if i set owner="Umair" in <img>, i'll have to 
    access that attribute through getAttribute() method.

    similarly, we can set attributes throught setAttribute(attribute, value)
    method too.
*/

/*
    To access data-attributes, (data-some-attribute),
    we will have to access it through:
    
    element.dataset.someAttribute;
    
    below is the example:
*/

/*
    HTML:
    <div data-id-name = "Umair" class="data-element"></div>
*/
console.log(document.querySelector(".data-element").dataset.idName);