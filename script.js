document.addEventListener('DOMContentLoaded', function(){

    // select the course list (ul)
    const list = document.querySelector('#course-list ul');

    // select the form
    const addForm = document.forms['add-course'];

    // ADD COURSE
    addForm.addEventListener('submit', function(e){

        e.preventDefault(); // stops page from refreshing

        // get the value from input box
        const value = addForm.querySelector('input[type="text"]').value;

        // create new elements
        const li = document.createElement('li');
        const courseName = document.createElement('span');
        const deleteBtn = document.createElement('span');

        // add text
        courseName.textContent = value;
        deleteBtn.textContent = 'Delete';

        // add classes
        courseName.classList.add('name');
        deleteBtn.classList.add('delete');

        // attach elements
        li.appendChild(courseName);
        li.appendChild(deleteBtn);

        // add li to list
        list.appendChild(li);

    });

    // DELETE COURSE
    list.addEventListener('click', function(e){

        if(e.target.className === 'delete'){

            const li = e.target.parentElement;
            li.parentNode.removeChild(li);

        }

    });

});