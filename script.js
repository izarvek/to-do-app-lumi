        // Get references to the key HTML elements
        const body = document.body;
        const inputBox = document.getElementById("input-box");
        const todoListContainer = document.getElementById("todo-list-container");
        const completedListContainer = document.getElementById("completed-list-container");
        const addButton = document.getElementById("add-button");
        const darkModeToggle = document.getElementById("dark-mode-toggle");
        const sunIcon = document.getElementById("sun-icon");
        const moonIcon = document.getElementById("moon-icon");

        // Function to show a custom message box instead of alert()
        function showMessage(message) {
            const messageBox = document.createElement("div");
            messageBox.textContent = message;
            messageBox.classList.add("message-box");
            document.body.appendChild(messageBox);
            
            setTimeout(() => {
                messageBox.remove();
            }, 3500); 
        }

        // Function to add a new task to the 'To Do' list
        function addTask() {
            if (inputBox.value === "") {
                showMessage("You must write something!");
            } else {
                let li = document.createElement("li");
                li.className = "flex items-center justify-between";
                li.innerHTML = `
                    <div class="flex items-center gap-4">
                        <span class="text-base font-medium">${inputBox.value}</span>
                    </div>
                    <!-- This div now contains both the 'Due today' and the close button with a gap -->
                    <div class="flex items-center gap-4"> 
                        <div class="flex items-center text-gray-400 text-sm">
                            <!-- Calendar Icon -->
                            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            Due today
                        </div>
                        <span class="close-btn text-2xl text-gray-400 font-light">&times;</span>
                    </div>
                `;
                todoListContainer.appendChild(li);
                inputBox.value = "";
                saveData();
            }
        }

        // Event listener to add a task on button click or 'Enter' key press
        addButton.addEventListener("click", addTask);
        inputBox.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                addTask();
            }
        });

        // Event listener for clicks on the list containers
        document.addEventListener("click", function(e) {
            // Check if the user clicked the close button
            if (e.target.classList.contains("close-btn")) {
                e.target.closest("li").remove();
                saveData();
            }
            // Check if the user clicked on a list item (or its child elements)
            else if (e.target.tagName === "LI" || e.target.closest("li")) {
                const li = e.target.closest("li");
                li.classList.toggle("checked");
                
                // Move the item between lists
                if (li.classList.contains("checked")) {
                    completedListContainer.appendChild(li);
                } else {
                    todoListContainer.prepend(li);
                }
                saveData();
            } 
        });

        // Function to toggle dark mode
        function toggleDarkMode() {
            body.classList.toggle("dark-mode");
            const isDarkMode = body.classList.contains("dark-mode");
            localStorage.setItem("darkMode", isDarkMode);
            
            // Toggle icons
            if (isDarkMode) {
                sunIcon.classList.add("hidden");
                moonIcon.classList.remove("hidden");
            } else {
                sunIcon.classList.remove("hidden");
                moonIcon.classList.add("hidden");
            }
        }
        
        // Event listener for the dark mode toggle button
        darkModeToggle.addEventListener("click", toggleDarkMode);

        // Save the current state of both lists to local storage
        function saveData() {
            localStorage.setItem("todoData", todoListContainer.innerHTML);
            localStorage.setItem("completedData", completedListContainer.innerHTML);
        }

        // Load data from local storage when the page starts
        function showTask() {
            todoListContainer.innerHTML = localStorage.getItem("todoData") || "";
            completedListContainer.innerHTML = localStorage.getItem("completedData") || "";
        }

        // Check for dark mode preference in local storage on page load
        function loadDarkModePreference() {
            const isDarkMode = localStorage.getItem("darkMode") === "true";
            if (isDarkMode) {
                body.classList.add("dark-mode");
                sunIcon.classList.add("hidden");
                moonIcon.classList.remove("hidden");
            } else {
                body.classList.remove("dark-mode");
                sunIcon.classList.remove("hidden");
                moonIcon.classList.add("hidden");
            }
        }

        // Initial calls to load saved tasks and dark mode preference
        showTask();
        loadDarkModePreference();
