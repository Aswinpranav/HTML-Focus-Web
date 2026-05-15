document.addEventListener('DOMContentLoaded', () => {
    // Timer Variables
    const TIME_LIMIT = 25 * 60; // 25 minutes in seconds
    let timePassed = 0;
    let timeLeft = TIME_LIMIT;
    let timerInterval = null;
    let isRunning = false;

    // DOM Elements - Timer
    const timeDisplay = document.getElementById('time-display');
    const startBtn = document.getElementById('start-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const resetBtn = document.getElementById('reset-btn');
    const circle = document.querySelector('.progress-ring__circle');

    // DOM Elements - Tasks
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    // Circle calculation
    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    circle.style.strokeDashoffset = circumference;

    function setProgress(percent) {
        const offset = circumference - percent / 100 * circumference;
        circle.style.strokeDashoffset = offset;
    }

    // Initialize Timer Display
    function formatTime(time) {
        let minutes = Math.floor(time / 60);
        let seconds = time % 60;
        if (minutes < 10) minutes = `0${minutes}`;
        if (seconds < 10) seconds = `0${seconds}`;
        return `${minutes}:${seconds}`;
    }

    function updateTimer() {
        timeLeft = TIME_LIMIT - timePassed;
        timeDisplay.innerHTML = formatTime(timeLeft);
        
        // Calculate progress
        const percent = ((TIME_LIMIT - timeLeft) / TIME_LIMIT) * 100;
        setProgress(percent);

        if (timeLeft === 0) {
            onTimesUp();
        }
    }

    function startTimer() {
        if (isRunning) return;
        isRunning = true;
        startBtn.classList.add('hidden');
        pauseBtn.classList.remove('hidden');

        timerInterval = setInterval(() => {
            timePassed += 1;
            updateTimer();
        }, 1000);
    }

    function pauseTimer() {
        isRunning = false;
        clearInterval(timerInterval);
        startBtn.classList.remove('hidden');
        pauseBtn.classList.add('hidden');
        startBtn.innerHTML = '<i class="fas fa-play"></i> Resume';
    }

    function resetTimer() {
        pauseTimer();
        timePassed = 0;
        startBtn.innerHTML = '<i class="fas fa-play"></i> Focus';
        updateTimer();
        setProgress(0);
    }

    function onTimesUp() {
        pauseTimer();
        alert("Flow state complete! Take a short break.");
        resetTimer();
    }

    // Timer Event Listeners
    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);

    // Initial call
    updateTimer();
    setProgress(0);

    // Task Manager Functions
    function addTask() {
        const text = taskInput.value.trim();
        if (text === '') return;

        const li = document.createElement('li');
        li.className = 'task-item';
        
        li.innerHTML = `
            <span class="task-text">${text}</span>
            <button class="delete-btn"><i class="fas fa-trash"></i></button>
        `;

        // Toggle completion
        li.querySelector('.task-text').addEventListener('click', () => {
            li.classList.toggle('completed');
        });

        // Delete task with animation
        li.querySelector('.delete-btn').addEventListener('click', () => {
            li.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => {
                li.remove();
            }, 300);
        });

        taskList.appendChild(li);
        taskInput.value = '';
    }

    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Add some initial tasks for demo
    setTimeout(() => {
        taskInput.value = "Review project specifications";
        addTask();
        setTimeout(() => {
            taskInput.value = "Implement new API endpoints";
            addTask();
        }, 400);
    }, 1000);
});
