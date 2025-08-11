//close (x) button for each list item
var mylist = document.getElementsByTagName("LI");
var i;
for (i = 0; i < mylist.length; i++) {
  var span = document.createElement("SPAN");
  var txt = document.createTextNode("x");
  span.className = "close";
  span.appendChild(txt);
  mylist[i].appendChild(span);

  addEditFeature(mylist[i]); // add edit feature
}

//hide the list item when close (X) is clicked
var close = document.getElementsByClassName("close");
var i;
for (i = 0; i < close.length; i++) {
  close[i].onclick = function() {
    var div = this.parentElement;
    div.style.display = "none";
  }
}

//check out the task when clicking on a task item
var list = document.querySelector('ul');
list.addEventListener('click', function(ev) {
  if (ev.target.tagName === 'LI') {
    ev.target.classList.toggle('checked');
  }
}, false);

// Create a new list item when clicking on the "Add" button
function newElement() {
  var li = document.createElement("li");
  var inputValue = document.getElementById("taskbar").value;
  var t = document.createTextNode(inputValue);
  li.appendChild(t);

  var dateValue = document.getElementById("taskDate")?.value;
  var timeValue = document.getElementById("taskTime")?.value;

  if (inputValue === '') {
    alert("Enter task to add to the list!");
  } else {
    if (dateValue || timeValue) {
      var dateSpan = document.createElement("span");
      dateSpan.className = "date-time";
      dateSpan.textContent = ` (${dateValue || ''} ${timeValue || ''})`;
      li.appendChild(dateSpan);
    }
    document.getElementById("tasks").appendChild(li);
  }

  document.getElementById("taskbar").value = "";
  if (document.getElementById("taskDate")) document.getElementById("taskDate").value = "";
  if (document.getElementById("taskTime")) document.getElementById("taskTime").value = "";

  var span = document.createElement("SPAN");
  var txt = document.createTextNode("\u00D7");
  span.className = "close";
  span.appendChild(txt);
  li.appendChild(span);

  for (i = 0; i < close.length; i++) {
    close[i].onclick = function() {
      var div = this.parentElement;
      div.style.display = "none";
    }
  }

  addEditFeature(li); // Add edit feature to new task
}

// ✅ Add Edit Feature on double click
function addEditFeature(li) {
  li.ondblclick = function(e) {
    // Ignore double-click on close button or date-time span
    if (e.target.className === 'close' || e.target.className === 'date-time') return;

    var currentText = li.firstChild.textContent.trim();
    var input = document.createElement("input");
    input.type = "text";
    input.value = currentText;
    input.className = "editInput";

    li.firstChild.replaceWith(input);
    input.focus();

    input.onblur = function() {
      var updatedText = document.createTextNode(input.value);
      input.replaceWith(updatedText);
    };

    input.onkeydown = function(e) {
      if (e.key === "Enter") {
        input.blur();
      }
    };
  };
}
