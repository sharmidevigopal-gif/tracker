// Activity data
let activities = [
    { name: "Wake up early", completed: false },
    { name: "Study JavaScript", completed: false },
    { name: "Exercise", completed: false },
    { name: "Read book", completed: false }
];

const list = document.getElementById("activityList");
const progress = document.getElementById("progress");

// display activities
function displayActivities(){
    list.innerHTML = "";

    activities.forEach((activity, index) => {

        let li = document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = activity.completed;

        checkbox.addEventListener("change", () => {
            activities[index].completed = checkbox.checked;
            updateProgress();
            displayActivities();
        });

        li.appendChild(checkbox);
        li.append(" " + activity.name);

        if(activity.completed){
            li.classList.add("completed");
        }

        list.appendChild(li);
    });

    updateProgress();
}

// update progress
function updateProgress(){
    let completedCount = activities.filter(a => a.completed).length;
    progress.textContent = `${completedCount} out of ${activities.length} completed`;
}

displayActivities();