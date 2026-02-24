1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
   getElementById, getElementsByClassName, and querySelector / querySelectorAll are used to select element in HTML document. getElementById is used to select element using ID, getElementByClassname is used to select element using class Name,
   querySelector is used to select single element, id, input etc and querySelectorAll is use to select matching all elements, list, card, button, etc.

2. How do you create and insert a new element into the DOM?
   There are a few method to insert new element into dom. Most uses method is creatElement. Here is the steps:
   const creatElement = document.createElement("div") then add text, div.textContent = " Create Element " then,
   div.classList.add('element'), div.id = 'myDiv'. Another method is appendChild, append

3. What is Event Bubbling? And how does it work?
   Event Bubbling is a working system. it is the event handing process into dom. It works children to Parents item.

4. What is Event Delegation in JavaScript? Why is it useful?
   Event Delegation is system to event listener in parent element instead child element.
   button > div > body > document . using this bubble system, it helps to get better performance, dynamic element, clear code etc.
5. What is the difference between preventDefault() and stopPropagation() methods?
   PreventDefault() prevents browser action and stopPropagation() stop event travelling upward.
